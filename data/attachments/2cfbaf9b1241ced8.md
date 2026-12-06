# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.setup.ts >> authenticate
- Location: tests/auth.setup.ts:10:6

# Error details

```
TimeoutError: locator.fill: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.login-form').locator('input[name="email"]')

```

# Page snapshot

```yaml
- generic [active]:
  - generic:
    - main:
      - paragraph [ref=e2]: This deployment is temporarily paused
      - paragraph [ref=e3]:
        - code [ref=e5]: sfo1::lsdh2-1796551902415-5bfb7893cf20
```

# Test source

```ts
  1   | import { Locator, Page, expect } from '@playwright/test';
  2   | import { AUTH_MESSAGES, PAGE_HEADINGS } from '@constants/messages';
  3   | import { ToastType } from '@constants/payment';
  4   | import { Timeouts } from '@constants/timeouts';
  5   | import { LOGIN_PAGE } from '@data/navigation.data';
  6   | import { BasePage } from '@pages/BasePage';
  7   | 
  8   | export class LoginPage extends BasePage {
  9   |   private readonly heading: Locator;
  10  |   private readonly form: Locator;
  11  |   private readonly emailInput: Locator;
  12  |   private readonly passwordInput: Locator;
  13  |   private readonly submitButton: Locator;
  14  |   private readonly rememberMeCheckbox: Locator;
  15  |   private readonly rememberMeLabel: Locator;
  16  |   private readonly forgotPasswordLink: Locator;
  17  |   private readonly registerLink: Locator;
  18  |   private readonly formErrorMessage: Locator;
  19  |   private readonly showPasswordButton: Locator;
  20  | 
  21  |   constructor(page: Page) {
  22  |     super(page);
  23  | 
  24  |     this.heading = page.getByRole('heading', { name: LOGIN_PAGE.heading });
  25  |     this.form = page.locator('.login-form');
  26  |     this.emailInput = this.form.locator('input[name="email"]');
  27  |     this.passwordInput = this.form.locator('input[name="password"]');
  28  |     this.submitButton = this.form.getByRole('button', { name: /^submit$/i });
  29  |     this.rememberMeCheckbox = this.form.locator('input[type="checkbox"]');
  30  |     this.rememberMeLabel = this.form.getByText(/remember me/i);
  31  |     this.forgotPasswordLink = this.form.getByRole('link', { name: /lost your password/i });
  32  |     this.registerLink = this.form.getByRole('link', { name: /register here/i });
  33  |     this.formErrorMessage = this.form.getByText(AUTH_MESSAGES.invalidCredentials);
  34  |     this.showPasswordButton = this.form.getByRole('button', {
  35  |       name: /show password|hide password/i,
  36  |     });
  37  |   }
  38  | 
  39  |   async open(): Promise<this> {
  40  |     await this.goto(LOGIN_PAGE.path);
  41  |     return this;
  42  |   }
  43  | 
  44  |   async expectLoaded(): Promise<void> {
  45  |     await this.expectPathname(LOGIN_PAGE.path);
  46  |     await expect(this.heading).toBeVisible();
  47  |     await expect(this.emailInput).toBeVisible();
  48  |     await expect(this.passwordInput).toBeVisible();
  49  |     await expect(this.submitButton).toBeVisible();
  50  |   }
  51  | 
  52  |   async fillCredentials(email: string, password: string): Promise<this> {
> 53  |     await this.emailInput.fill(email);
      |                           ^ TimeoutError: locator.fill: Timeout 15000ms exceeded.
  54  |     await this.passwordInput.fill(password);
  55  |     return this;
  56  |   }
  57  | 
  58  |   async fillEmailOnly(email: string): Promise<this> {
  59  |     await this.emailInput.fill(email);
  60  |     return this;
  61  |   }
  62  | 
  63  |   async fillPasswordOnly(password: string): Promise<this> {
  64  |     await this.passwordInput.fill(password);
  65  |     return this;
  66  |   }
  67  | 
  68  |   async setRememberMe(checked: boolean): Promise<this> {
  69  |     if (checked) {
  70  |       await this.rememberMeCheckbox.check();
  71  |     } else {
  72  |       await this.rememberMeCheckbox.uncheck();
  73  |     }
  74  |     return this;
  75  |   }
  76  | 
  77  |   async expectRememberMeVisibleAndUnchecked(): Promise<void> {
  78  |     await expect(this.rememberMeLabel).toBeVisible();
  79  |     await expect(this.rememberMeCheckbox).not.toBeChecked();
  80  |   }
  81  | 
  82  |   async expectRememberMeChecked(): Promise<void> {
  83  |     await expect(this.rememberMeCheckbox).toBeChecked();
  84  |   }
  85  | 
  86  |   async expectRememberMeUnchecked(): Promise<void> {
  87  |     await expect(this.rememberMeCheckbox).not.toBeChecked();
  88  |   }
  89  | 
  90  |   async submit(): Promise<this> {
  91  |     await this.submitButton.click();
  92  |     return this;
  93  |   }
  94  | 
  95  |   async submitLogin(email: string, password: string, rememberMe = false): Promise<this> {
  96  |     await this.fillCredentials(email, password);
  97  |     await this.setRememberMe(rememberMe);
  98  |     await this.submit();
  99  |     return this;
  100 |   }
  101 | 
  102 |   async login(email: string, password: string, rememberMe = false): Promise<this> {
  103 |     for (let attempt = 1; attempt <= 3; attempt += 1) {
  104 |       if (!/\/login/.test(this.page.url())) {
  105 |         await this.open();
  106 |       }
  107 |       await this.fillCredentials(email, password);
  108 |       await this.setRememberMe(rememberMe);
  109 |       await this.submit();
  110 | 
  111 |       const loggedIn = await this.loggedInLocator()
  112 |         .first()
  113 |         .waitFor({ state: 'visible', timeout: 8_000 })
  114 |         .then(() => true)
  115 |         .catch(() => false);
  116 |       if (loggedIn) {
  117 |         return this;
  118 |       }
  119 |       if (attempt < 3) {
  120 |         await this.page.waitForTimeout(4000 * attempt);
  121 |       }
  122 |     }
  123 |     throw new Error('Login did not succeed after retries');
  124 |   }
  125 | 
  126 |   private loggedInLocator(): Locator {
  127 |     return this.page
  128 |       .getByRole('button', { name: /^logout$/i })
  129 |       .or(this.page.getByRole('link', { name: /signed in as/i }));
  130 |   }
  131 | 
  132 |   async expectLoginSuccess(): Promise<void> {
  133 |     await expect(this.loggedInLocator().first()).toBeVisible({ timeout: Timeouts.Toast });
  134 |     await expect(this.page).toHaveURL((url) => {
  135 |       const path = url.pathname.replace(/\/$/, '');
  136 |       return path === '' || path === '/';
  137 |     }, { timeout: Timeouts.Assertion });
  138 |     await expect(this.page).toHaveTitle(PAGE_HEADINGS.siteTitle);
  139 |     await this.acceptCookiesIfVisible();
  140 |   }
  141 | 
  142 |   async openForgotPassword(): Promise<void> {
  143 |     await this.forgotPasswordLink.click();
  144 |   }
  145 | 
  146 |   async openRegister(): Promise<void> {
  147 |     await this.registerLink.click();
  148 |   }
  149 | 
  150 |   async expectValidationMessage(message: string | RegExp): Promise<void> {
  151 |     await expect(this.form.getByText(message)).toBeVisible();
  152 |   }
  153 | 
```