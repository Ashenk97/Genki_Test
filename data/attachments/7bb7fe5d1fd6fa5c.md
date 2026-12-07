# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mobile-nav.spec.ts >> Mobile navigation >> should open the hamburger menu with primary destinations
- Location: tests/mobile-nav.spec.ts:5:7

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('header.topbar-shadow').getByRole('button', { name: /open menu/i })

```

# Page snapshot

```yaml
- generic [active]:
  - generic:
    - main:
      - paragraph [ref=e2]: This deployment is temporarily paused
      - paragraph [ref=e3]:
        - code [ref=e5]: iad1::8b2wd-1796642324113-e5f144c4c9ea
```

# Test source

```ts
  110 |     await expect(this.accountLink).toHaveCount(0);
  111 |   }
  112 | 
  113 |   async expectLoggedIn(displayName?: string): Promise<void> {
  114 |     await this.revealHeader();
  115 |     await expect(this.logoutLink).toBeVisible();
  116 |     await expect(this.accountLink).toBeVisible();
  117 |     await expect(this.loginLink).toHaveCount(0);
  118 |     if (displayName) {
  119 |       await expect(this.accountLink).toContainText(displayName);
  120 |     }
  121 |   }
  122 | 
  123 |   async openAccountDashboard(): Promise<void> {
  124 |     await this.revealHeader();
  125 |     await this.accountLink.click();
  126 |     await this.waitForPageLoad();
  127 |     await this.acceptCookiesIfVisible();
  128 |   }
  129 | 
  130 |   async clickLogout(): Promise<void> {
  131 |     await this.logoutLink.click();
  132 |     await this.expectToast(AUTH_MESSAGES.logoutToast, ToastType.Success);
  133 |     await expect(this.logoutLink).toHaveCount(0, { timeout: Timeouts.Assertion });
  134 |     await expect(this.loginLink).toBeVisible({ timeout: Timeouts.Assertion });
  135 |     await this.acceptCookiesIfVisible();
  136 |   }
  137 | 
  138 |   async reloadPage(): Promise<void> {
  139 |     await this.page.reload();
  140 |     await this.waitForPageLoad();
  141 |   }
  142 | 
  143 |   utilityLink(name: string): Locator {
  144 |     const links: Record<string, Locator> = {
  145 |       phone: this.phoneLink,
  146 |       whatsapp: this.whatsappLink,
  147 |       facebook: this.facebookLink,
  148 |       instagram: this.instagramLink,
  149 |       login: this.loginLink,
  150 |     };
  151 | 
  152 |     const link = links[name];
  153 |     if (!link) {
  154 |       throw new Error(`Unknown header utility link: ${name}`);
  155 |     }
  156 |     return link;
  157 |   }
  158 | 
  159 |   async clickLogo(): Promise<void> {
  160 |     await this.logoLink.click();
  161 |     await this.waitForPageLoad();
  162 |     await this.acceptCookiesIfVisible();
  163 |   }
  164 | 
  165 |   async clickTopLevel(name: string): Promise<void> {
  166 |     await this.topLevelLink(name).click();
  167 |     await this.waitForPageLoad();
  168 |     await this.acceptCookiesIfVisible();
  169 |   }
  170 | 
  171 |   async clickDropdownItem(category: string, itemName: string): Promise<void> {
  172 |     const menuItem = this.categoryItem(category);
  173 |     await this.topLevelLink(category).hover();
  174 | 
  175 |     const dropdownLink = menuItem.getByRole('link', { name: itemName });
  176 | 
  177 |     await expect(dropdownLink).toBeVisible();
  178 |     await dropdownLink.click();
  179 |     await this.waitForPageLoad();
  180 |     await this.acceptCookiesIfVisible();
  181 |   }
  182 | 
  183 |   async openCart(): Promise<void> {
  184 |     await this.cartButton.click();
  185 |   }
  186 | 
  187 |   async openWishlist(): Promise<void> {
  188 |     await this.wishlistButton.click();
  189 |   }
  190 | 
  191 |   async expectEmptyCartDrawer(): Promise<void> {
  192 |     await expect(this.page.getByRole('heading', { name: /^cart$/i })).toBeVisible();
  193 |     await expect(this.page.getByText(AUTH_MESSAGES.drawerCartEmpty)).toBeVisible();
  194 |   }
  195 | 
  196 |   async expectEmptyWishlistDrawer(): Promise<void> {
  197 |     await expect(this.page.getByRole('heading', { name: /^wishlist$/i })).toBeVisible();
  198 |     await expect(this.page.getByText(AUTH_MESSAGES.wishlistEmpty)).toBeVisible();
  199 |   }
  200 | 
  201 |   async expectCartBadgeHasItems(): Promise<void> {
  202 |     await expect(this.cartButton).toHaveAttribute('aria-label', /open cart,\s*\d+\s*item/i);
  203 |   }
  204 | 
  205 |   async expectCartBadgeEmpty(): Promise<void> {
  206 |     await expect(this.cartButton).toHaveAttribute('aria-label', /^open cart$/i);
  207 |   }
  208 | 
  209 |   async openMobileMenu(): Promise<void> {
> 210 |     await this.mobileMenuButton.click();
      |                                 ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  211 |     await expect(this.mobileMenu).toHaveClass(/active/);
  212 |   }
  213 | 
  214 |   async expectMobileMenuVisible(): Promise<void> {
  215 |     await expect(this.mobileMenu).toHaveClass(/active/);
  216 |     await expect(
  217 |       this.mobileMenu.getByRole('link', { name: /^men$/i }).or(
  218 |         this.mobileMenu.getByText(/^men$/i),
  219 |       ).first(),
  220 |     ).toBeVisible();
  221 |   }
  222 | 
  223 |   async clickMobileNav(name: string): Promise<void> {
  224 |     const link = this.mobileMenu.getByRole('link', {
  225 |       name: new RegExp(`^${escapeRegExp(name)}$`, 'i'),
  226 |     }).first();
  227 |     await link.click();
  228 |     await this.waitForPageLoad();
  229 |     await this.acceptCookiesIfVisible();
  230 |   }
  231 | 
  232 |   private topLevelLink(name: string): Locator {
  233 |     return this.desktopNav.getByRole('link', {
  234 |       name: new RegExp(`^${escapeRegExp(name)}$`, 'i'),
  235 |     });
  236 |   }
  237 | 
  238 |   private categoryItem(name: string): Locator {
  239 |     return this.desktopNav.getByRole('listitem').filter({
  240 |       has: this.page.getByRole('link', {
  241 |         name: new RegExp(`^${escapeRegExp(name)}$`, 'i'),
  242 |       }),
  243 |     });
  244 |   }
  245 | }
  246 | 
```