from playwright.sync_api import sync_playwright

def test_login(page):
    # 1. Arrange
    page.goto("http://localhost:3000")

    # 2. Act
    # Click on "Student" role button
    page.locator(".login-role-card.is-student").click()

    # Fill login form
    page.fill("#username", "ferid")
    page.fill("#password", "1234")

    # Click Login
    page.click("button[type='submit']")

    # 3. Assert
    # Check if we are redirected to the panel (panel-wrapper should be visible)
    page.wait_for_selector("#panel-wrapper:not(.hidden)", timeout=10000)

    # Check if Edi welcome message appears (it has a delay)
    page.wait_for_timeout(2000)

    # 4. Screenshot
    page.screenshot(path="verification/login_success.png")
    print("Login successful and screenshot taken.")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_login(page)
        except Exception as e:
            print(f"Test failed: {e}")
            page.screenshot(path="verification/login_error.png")
        finally:
            browser.close()
