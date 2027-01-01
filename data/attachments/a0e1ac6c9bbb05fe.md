# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.setup.ts >> authenticate
- Location: tests/auth.setup.ts:10:1

# Error details

```
TimeoutError: locator.fill: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.login-form').locator('input[name="email"]')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - region "Notifications alt+T"
  - banner [ref=e2]:
    - link "Free islandwide delivery on orders of LKR 5,000 or more" [ref=e3] [cursor=pointer]:
      - /url: /shipping-policy
    - generic [ref=e5]:
      - link "Genki Wardrobe home" [ref=e6] [cursor=pointer]:
        - /url: /
        - img "Genki Wardrobe" [ref=e7]
      - navigation "Main" [ref=e8]:
        - button "Shop" [ref=e9] [cursor=pointer]
        - link "Collections" [ref=e12] [cursor=pointer]:
          - /url: /collection
        - link "Anime" [ref=e13] [cursor=pointer]:
          - /url: /collection/anime
      - generic [ref=e14]:
        - link "Search" [ref=e15] [cursor=pointer]:
          - /url: /search
        - link "Account, log in" [ref=e19] [cursor=pointer]:
          - /url: ""
          - generic [ref=e23]: Account
        - link "Wishlist" [ref=e24] [cursor=pointer]:
          - /url: /wishlist
        - link "Shopping bag, 0 pieces" [ref=e27] [cursor=pointer]:
          - /url: /cart
          - generic [aria-hidden] [ref=e31]: "0"
  - main [ref=e32]:
    - generic [ref=e33]:
      - generic [ref=e36]: 元気
      - generic [ref=e37]:
        - heading "Sign in" [level=1] [ref=e38]
        - paragraph [ref=e39]: Follow your orders and spend your points.
        - generic [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: Email address
            - textbox "Email address" [required] [ref=e44]
          - generic [ref=e45]:
            - generic [ref=e46]: Password
            - generic [ref=e47]:
              - textbox "Password" [required] [ref=e48]
              - button "Show password" [ref=e49] [cursor=pointer]
          - link "Forgot password?" [ref=e53] [cursor=pointer]:
            - /url: /forgot-password
          - button "Sign in" [ref=e54] [cursor=pointer]
        - paragraph [ref=e58]:
          - text: New to Genki?
          - link "Create account" [ref=e59] [cursor=pointer]:
            - /url: /register
  - contentinfo [ref=e60]:
    - region "Delivery, exchanges and payment" [ref=e61]:
      - link "Islandwide delivery Free on orders of LKR 5,000 or more" [ref=e62] [cursor=pointer]:
        - /url: /shipping-policy
        - generic [ref=e68]:
          - generic [ref=e69]: Islandwide delivery
          - text: Free on orders of LKR 5,000 or more
      - link "Size exchanges View exchange policy" [ref=e70] [cursor=pointer]:
        - /url: /return-policy
        - generic [ref=e74]:
          - generic [ref=e75]: Size exchanges
          - text: View exchange policy
      - generic [ref=e76]:
        - img "Visa, Mastercard and American Express" [ref=e77]
        - img "Koko" [ref=e78]
    - region "Genki Mail" [ref=e79]:
      - generic [ref=e80]:
        - generic [ref=e82]:
          - generic [ref=e83]: 元気
          - generic [ref=e88]: GENKI • 2023
        - generic [ref=e94]:
          - heading "Genki Mail" [level=2] [ref=e95]
          - paragraph [ref=e96]: New drops, restocks and offers in your inbox.
      - generic [ref=e97]:
        - generic [ref=e98]:
          - textbox "Email address" [required] [ref=e99]:
            - /placeholder: Your email address
          - button "Subscribe" [ref=e100] [cursor=pointer]
        - status [ref=e103]
    - region "Store links" [ref=e104]:
      - generic [ref=e105]:
        - link "Genki Wardrobe home" [ref=e106] [cursor=pointer]:
          - /url: /
          - img "Genki Wardrobe" [ref=e107]
        - paragraph [ref=e108]: Japanese-inspired streetwearMade in Sri Lanka since 2023
        - link "contact@genkiwardrobe.com" [ref=e109] [cursor=pointer]:
          - /url: mailto:contact@genkiwardrobe.com
        - link "+94 70 100 2922" [ref=e110] [cursor=pointer]:
          - /url: tel:+94701002922
      - generic [ref=e111]:
        - heading "Shop" [level=3] [ref=e112]
        - list [ref=e113]:
          - listitem [ref=e114]:
            - link "All pieces" [ref=e115] [cursor=pointer]:
              - /url: /shop
          - listitem [ref=e116]:
            - link "Collections" [ref=e117] [cursor=pointer]:
              - /url: /collection
          - listitem [ref=e118]:
            - link "Culture series" [ref=e119] [cursor=pointer]:
              - /url: /collection/culture
          - listitem [ref=e120]:
            - link "Anime" [ref=e121] [cursor=pointer]:
              - /url: /collection/anime
          - listitem [ref=e122]:
            - link "Acid-Wash Series" [ref=e123] [cursor=pointer]:
              - /url: /collection/acid-wash
          - listitem [ref=e124]:
            - link "JDM" [ref=e125] [cursor=pointer]:
              - /url: /collection/jdm
          - listitem [ref=e126]:
            - link "Tees" [ref=e127] [cursor=pointer]:
              - /url: /shop
      - generic [ref=e128]:
        - heading "Help" [level=3] [ref=e129]
        - list [ref=e130]:
          - listitem [ref=e131]:
            - link "Size guide" [ref=e132] [cursor=pointer]:
              - /url: /size-guide
          - listitem [ref=e133]:
            - link "Shipping & delivery" [ref=e134] [cursor=pointer]:
              - /url: /shipping-policy
          - listitem [ref=e135]:
            - link "Returns & exchanges" [ref=e136] [cursor=pointer]:
              - /url: /return-policy
          - listitem [ref=e137]:
            - link "FAQs" [ref=e138] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=e139]:
            - link "Contact us" [ref=e140] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e141]:
        - heading "My Genki" [level=3] [ref=e142]
        - list [ref=e143]:
          - listitem [ref=e144]:
            - link "Dashboard" [ref=e145] [cursor=pointer]:
              - /url: /my-account/dashboard
          - listitem [ref=e146]:
            - link "My orders" [ref=e147] [cursor=pointer]:
              - /url: /my-account/orders
          - listitem [ref=e148]:
            - link "Wishlist" [ref=e149] [cursor=pointer]:
              - /url: /wishlist
          - listitem [ref=e150]:
            - link "Rewards" [ref=e151] [cursor=pointer]:
              - /url: /rewards
          - listitem [ref=e152]:
            - link "Behind the print" [ref=e153] [cursor=pointer]:
              - /url: /behind-the-print/nishikigoi
      - generic [ref=e154]:
        - heading "Follow us" [level=3] [ref=e155]
        - list [ref=e156]:
          - listitem [ref=e157]:
            - link "Instagram" [ref=e158] [cursor=pointer]:
              - /url: https://instagram.com/genkiwardrobelk
          - listitem [ref=e161]:
            - link "TikTok" [ref=e162] [cursor=pointer]:
              - /url: https://www.tiktok.com/@genkiwardrobelk
          - listitem [ref=e165]:
            - link "Facebook" [ref=e166] [cursor=pointer]:
              - /url: https://facebook.com/genkiwardrobelk
          - listitem [ref=e169]:
            - link "WhatsApp" [ref=e170] [cursor=pointer]:
              - /url: https://wa.me/94701002922
    - region "Legal" [ref=e173]:
      - generic [ref=e174]: © 2027 Genki Wardrobe
      - list [ref=e175]:
        - listitem [ref=e176]:
          - link "Privacy policy" [ref=e177] [cursor=pointer]:
            - /url: /privacy-policy
        - listitem [ref=e178]:
          - link "Terms & conditions" [ref=e179] [cursor=pointer]:
            - /url: /terms-and-conditions
        - listitem [ref=e180]:
          - link "Rewards policy" [ref=e181] [cursor=pointer]:
            - /url: /loyalty-policy
      - button "Back to top" [ref=e182] [cursor=pointer]
  - status [ref=e185]
  - alert [ref=e186]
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