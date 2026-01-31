from playwright.sync_api import sync_playwright

def debug_landing(page):
    page.goto("http://localhost:3000")
    page.wait_for_timeout(2000) # Wait for animations
    page.screenshot(path="verification/landing_debug.png")
    print("Landing page screenshot taken.")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            debug_landing(page)
        finally:
            browser.close()
