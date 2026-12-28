from playwright.sync_api import sync_playwright
from pathlib import Path
from shutil import which
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('google-chrome'))
    p=browser.new_page()
    p.set_default_timeout(6000)
    p.goto(Path('index.html').resolve().as_uri())
    p.click('#demo')
    p.click('[data-tab=schedule]')
    assert p.locator('.record').count()==22
    p.click('[data-tab=findings]')
    p.click('[data-edit="0"]')
    p.select_option('[name=status]','Closed')
    p.click('button[type=submit]')
    assert 'correction' in p.inner_text('#error')
    p.click('#cancel')
    with p.expect_download() as out:
        p.click('#backup')
    p.set_input_files('#file',out.value.path())
    p.wait_for_function('document.querySelectorAll("#choose option").length===2')
    p.reload()
    assert p.locator('#choose option').count()==2
    p.click('[data-tab=report]')
    assert 'F-001' in p.inner_text('#content')
    assert p.pdf().startswith(b'%PDF')
    p.set_viewport_size({'width':375,'height':740})
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.click('#new')
    for key in ['name','org','lead','standard','scope','objectives']:
        p.fill('[name='+key+']','Training audit')
    p.click('button[type=submit]')
    assert p.locator('#choose option').count()==3
    browser.close()
