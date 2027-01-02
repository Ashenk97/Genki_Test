# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mobile-checkout.spec.ts >> Mobile checkout >> should place a COD order on a phone viewport
- Location: tests/mobile-checkout.spec.ts:20:3

# Error details

```
TimeoutError: locator.evaluate: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('input[name="product-color"][value="Ash" i]').first()

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - region "Notifications alt+T"
  - banner [ref=e2]:
    - link "Free islandwide delivery on orders of LKR 5,000 or more" [ref=e3] [cursor=pointer]:
      - /url: /shipping-policy
    - generic [ref=e5]:
      - generic [ref=e6]:
        - button "Open menu" [ref=e7] [cursor=pointer]
        - link "Search" [ref=e9] [cursor=pointer]:
          - /url: /search
      - link "Genki Wardrobe home" [ref=e13] [cursor=pointer]:
        - /url: /
        - img "Genki Wardrobe" [ref=e14]
      - generic [ref=e15]:
        - link "Account, log in" [ref=e16] [cursor=pointer]:
          - /url: /login
        - link "Shopping bag, 0 pieces" [ref=e20] [cursor=pointer]:
          - /url: /cart
          - generic [aria-hidden] [ref=e24]: "0"
  - main [ref=e25]:
    - navigation "Breadcrumb" [ref=e26]:
      - list [ref=e27]:
        - listitem [ref=e28]:
          - link "Home" [ref=e29] [cursor=pointer]:
            - /url: /
          - text: /
        - listitem [ref=e30]:
          - link "Acid-Wash Series" [ref=e31] [cursor=pointer]:
            - /url: /collection/acid-wash
          - text: /
        - listitem [ref=e32]: Akaza Acid Wash Oversized Tee
    - generic [ref=e33]:
      - generic [ref=e34]:
        - generic [ref=e35]:
          - region "Akaza Acid Wash Oversized Tee photos" [ref=e36]:
            - 'button "Open photo 1 of 2 full screen: Akaza Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=e37] [cursor=pointer]':
              - img "Akaza Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=e38]
            - 'button "Open photo 2 of 2 full screen: Akaza Acid Wash Oversized Tee in Ash, back view, worn by a female model" [ref=e39] [cursor=pointer]':
              - img "Akaza Acid Wash Oversized Tee in Ash, back view, worn by a female model" [ref=e40]
          - button "Previous photo" [ref=e41] [cursor=pointer]
          - button "Next photo" [ref=e44] [cursor=pointer]
          - generic [aria-hidden]: 1 / 2
        - group "Choose a photo" [ref=e47]:
          - button [ref=e48] [cursor=pointer]:
            - 'img "Photo 1 of 2: Akaza Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=e49]'
          - button [ref=e50] [cursor=pointer]:
            - 'img "Photo 2 of 2: Akaza Acid Wash Oversized Tee in Ash, back view, worn by a female model" [ref=e51]'
          - button [ref=e53] [cursor=pointer]:
            - 'img "Switch to Black, sold out: Akaza Acid Wash Oversized Tee in Black, back view, worn by a male model" [ref=e54]'
            - generic [aria-hidden] [ref=e55]: Black
          - button [ref=e56] [cursor=pointer]:
            - 'img "Switch to Brown: Akaza Acid Wash Oversized Tee in Brown, back view, worn by a male model" [ref=e57]'
            - generic [aria-hidden] [ref=e58]: Brown
          - button [ref=e59] [cursor=pointer]:
            - 'img "Switch to Pink: Akaza Acid Wash Oversized Tee in Pink, back view, worn by a female model" [ref=e60]'
            - generic [aria-hidden] [ref=e61]: Pink
          - button [ref=e62] [cursor=pointer]:
            - 'img "Switch to Purple, sold out: Akaza Acid Wash Oversized Tee in Purple, back view, worn by a male model" [ref=e63]'
            - generic [aria-hidden] [ref=e64]: Purple
      - generic [ref=e65]:
        - generic [ref=e66]:
          - paragraph [ref=e67]:
            - link "Anime" [ref=e68] [cursor=pointer]:
              - /url: /collection/anime
            - text: / Acid-wash oversized tee
          - button "Share Akaza Acid Wash Oversized Tee" [ref=e69] [cursor=pointer]
        - heading "Akaza Acid Wash Oversized Tee" [level=1] [ref=e76]
        - paragraph [ref=e77]: LKR 4,490
        - paragraph [ref=e78]:
          - generic [ref=e79]: or 3 × LKR 1,587 with
          - img "Koko" [ref=e80]
          - link "How paying in 3 with Koko works (opens paykoko.com in a new tab)" [ref=e81] [cursor=pointer]:
            - /url: https://paykoko.com/customer-education
        - group "Colour" [ref=e84]:
          - generic [aria-hidden] [ref=e86]: Colour
          - generic [ref=e87]:
            - generic [ref=e88] [cursor=pointer]:
              - radio "Black , sold out" [ref=e89]
              - generic [ref=e91]: Black
              - generic [ref=e92]: ", sold out"
            - generic [ref=e93] [cursor=pointer]:
              - radio "Ash" [checked] [ref=e94]
              - generic [ref=e96]: Ash
            - generic [ref=e97] [cursor=pointer]:
              - radio "Brown" [ref=e98]
              - generic [ref=e100]: Brown
            - generic [ref=e101] [cursor=pointer]:
              - radio "Pink" [ref=e102]
              - generic [ref=e104]: Pink
            - generic [ref=e105] [cursor=pointer]:
              - radio "Purple , sold out" [ref=e106]
              - generic [ref=e108]: Purple
              - generic [ref=e109]: ", sold out"
        - group "Size" [ref=e110]:
          - button "Size guide" [ref=e112] [cursor=pointer]
          - generic [ref=e113]:
            - generic [ref=e114]:
              - radio "S , sold out" [disabled] [ref=e115]
              - generic [ref=e116]: S
              - generic [ref=e117]: ", sold out"
            - generic [ref=e118] [cursor=pointer]:
              - radio "M , only 3 left" [ref=e119]
              - generic [ref=e120]: M
              - generic [ref=e121]: ", only 3 left"
            - generic [ref=e123] [cursor=pointer]:
              - radio "L" [ref=e124]
              - generic [ref=e125]: L
            - generic [ref=e126] [cursor=pointer]:
              - radio "XL" [ref=e127]
              - generic [ref=e128]: XL
            - generic [ref=e129]:
              - radio "XXL , sold out" [disabled] [ref=e130]
              - generic [ref=e131]: XXL
              - generic [ref=e132]: ", sold out"
          - paragraph [ref=e133]: Select a size to check availability.
        - generic [ref=e134]:
          - group "Quantity" [ref=e135]:
            - button "One fewer" [disabled] [ref=e136]
            - status "Quantity 1" [ref=e138]: "1"
            - button "One more" [disabled] [ref=e139]
          - button "Add to bag" [ref=e141] [cursor=pointer]
          - button "Save in Ash to your wishlist" [ref=e144] [cursor=pointer]
        - generic [ref=e147]:
          - link "Free delivery from LKR 5,000" [ref=e148] [cursor=pointer]:
            - /url: /shipping-policy
          - link "7-day size exchanges" [ref=e154] [cursor=pointer]:
            - /url: /return-policy
        - generic [ref=e158]:
          - group [ref=e159]:
            - generic "Design notes –" [ref=e160] [cursor=pointer]
            - generic [ref=e161]:
              - paragraph [ref=e162]: "The \"NO.3\" in the corner isn't decoration. Upper Rank Three: the demon who faced Rengoku on the Mugen Train, then took on Tanjiro and Water Hashira Giyu at once in the Infinity Castle."
              - paragraph [ref=e163]: "Akaza in a raw, distressed manga style: his face with its navy markings, his name in bold red, and 猗窩座 (Akaza) running down the side."
              - paragraph [ref=e164]: A large back print on an acid-washed oversized tee. Every acid-washed tee fades a little differently, so no two are exactly alike.
              - paragraph [ref=e165]: Unisex, with a relaxed oversized fit and dropped shoulders. Check the size chart below to find your size. If it doesn't fit, you can exchange it for another size within 7 days of delivery.
              - paragraph [ref=e166]: Available in Black, Ash, Brown, Pink and Purple.
          - group [ref=e167]:
            - generic "Fit, fabric & care +" [ref=e168] [cursor=pointer]
    - region "You may also like" [ref=e169]:
      - heading "You may also like" [level=2] [ref=e170]
      - generic [ref=e171]:
        - article [ref=e172]:
          - link "Shinobu Acid Wash Oversized Tee in Ash, back view, worn by a female model Shinobu Acid Wash Oversized Tee LKR 4,490" [ref=e173] [cursor=pointer]:
            - /url: /products/shinobu-acid-wash-oversized-tee?colour=ash
            - img "Shinobu Acid Wash Oversized Tee in Ash, back view, worn by a female model" [ref=e175]
            - generic [ref=e176]:
              - generic [ref=e177]: Shinobu Acid Wash Oversized Tee
              - generic [ref=e178]: LKR 4,490
          - button "Save Shinobu Acid Wash Oversized Tee in Ash to your wishlist" [ref=e179] [cursor=pointer]
          - group "Shinobu Acid Wash Oversized Tee colours" [ref=e182]:
            - button "Ash" [pressed] [ref=e183] [cursor=pointer]
            - button "Pink" [ref=e185] [cursor=pointer]
        - article [ref=e187]:
          - link "Rengoku Acid Wash Oversized Tee in Ash, back view, worn by a male model Rengoku Acid Wash Oversized Tee LKR 4,490" [ref=e188] [cursor=pointer]:
            - /url: /products/rengoku-acid-wash-oversized-tee?colour=ash
            - img "Rengoku Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=e190]
            - generic [ref=e191]:
              - generic [ref=e192]: Rengoku Acid Wash Oversized Tee
              - generic [ref=e193]: LKR 4,490
          - button "Save Rengoku Acid Wash Oversized Tee in Ash to your wishlist" [ref=e194] [cursor=pointer]
          - group "Rengoku Acid Wash Oversized Tee colours" [ref=e197]:
            - button "Ash" [pressed] [ref=e198] [cursor=pointer]
            - button "Brown" [ref=e200] [cursor=pointer]
            - button "Pink" [ref=e202] [cursor=pointer]
        - article [ref=e204]:
          - link "Muichiro Acid Wash Oversized Tee in Ash, back view, worn by a male model Muichiro Acid Wash Oversized Tee LKR 4,490" [ref=e205] [cursor=pointer]:
            - /url: /products/muichiro-acid-wash-oversized-tee?colour=ash
            - img "Muichiro Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=e207]
            - generic [ref=e208]:
              - generic [ref=e209]: Muichiro Acid Wash Oversized Tee
              - generic [ref=e210]: LKR 4,490
          - button "Save Muichiro Acid Wash Oversized Tee in Ash to your wishlist" [ref=e211] [cursor=pointer]
          - group "Muichiro Acid Wash Oversized Tee colours" [ref=e214]:
            - button "Ash" [pressed] [ref=e215] [cursor=pointer]
            - button "Pink" [ref=e217] [cursor=pointer]
        - article [ref=e219]:
          - link "Kokushibo Acid Wash Oversized Tee in Ash, back view, worn by a male model Kokushibo Acid Wash Oversized Tee LKR 4,490" [ref=e220] [cursor=pointer]:
            - /url: /products/kokushibo-acid-wash-oversized-tee?colour=ash
            - img "Kokushibo Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=e222]
            - generic [ref=e223]:
              - generic [ref=e224]: Kokushibo Acid Wash Oversized Tee
              - generic [ref=e225]: LKR 4,490
          - button "Save Kokushibo Acid Wash Oversized Tee in Ash to your wishlist" [ref=e226] [cursor=pointer]
          - group "Kokushibo Acid Wash Oversized Tee colours" [ref=e229]:
            - button "Ash" [pressed] [ref=e230] [cursor=pointer]
            - button "Brown" [ref=e232] [cursor=pointer]
            - button "Pink" [ref=e234] [cursor=pointer]
  - contentinfo [ref=e236]:
    - region "Delivery, exchanges and payment" [ref=e237]:
      - link "Islandwide delivery Free on orders of LKR 5,000 or more" [ref=e238] [cursor=pointer]:
        - /url: /shipping-policy
        - generic [ref=e244]:
          - generic [ref=e245]: Islandwide delivery
          - text: Free on orders of LKR 5,000 or more
      - link "Size exchanges View exchange policy" [ref=e246] [cursor=pointer]:
        - /url: /return-policy
        - generic [ref=e250]:
          - generic [ref=e251]: Size exchanges
          - text: View exchange policy
      - generic [ref=e252]:
        - img "Visa, Mastercard and American Express" [ref=e253]
        - img "Koko" [ref=e254]
    - region "Genki Mail" [ref=e255]:
      - generic [ref=e256]:
        - generic [ref=e258]:
          - generic [ref=e259]: 元気
          - generic [ref=e264]: GENKI • 2023
        - generic [ref=e270]:
          - heading "Genki Mail" [level=2] [ref=e271]
          - paragraph [ref=e272]: New drops, restocks and offers in your inbox.
      - generic [ref=e273]:
        - generic [ref=e274]:
          - textbox "Email address" [required] [ref=e275]:
            - /placeholder: Your email address
          - button "Subscribe" [ref=e276] [cursor=pointer]
        - status [ref=e279]
    - region "Store links" [ref=e280]:
      - generic [ref=e281]:
        - link "Genki Wardrobe home" [ref=e282] [cursor=pointer]:
          - /url: /
          - img "Genki Wardrobe" [ref=e283]
        - paragraph [ref=e284]: Japanese-inspired streetwearMade in Sri Lanka since 2023
        - link "contact@genkiwardrobe.com" [ref=e285] [cursor=pointer]:
          - /url: mailto:contact@genkiwardrobe.com
        - link "+94 70 100 2922" [ref=e286] [cursor=pointer]:
          - /url: tel:+94701002922
      - generic [ref=e287]:
        - heading "Shop" [level=3] [ref=e288]
        - list [ref=e289]:
          - listitem [ref=e290]:
            - link "All pieces" [ref=e291] [cursor=pointer]:
              - /url: /shop
          - listitem [ref=e292]:
            - link "Collections" [ref=e293] [cursor=pointer]:
              - /url: /collection
          - listitem [ref=e294]:
            - link "Culture series" [ref=e295] [cursor=pointer]:
              - /url: /collection/culture
          - listitem [ref=e296]:
            - link "Anime" [ref=e297] [cursor=pointer]:
              - /url: /collection/anime
          - listitem [ref=e298]:
            - link "Acid-Wash Series" [ref=e299] [cursor=pointer]:
              - /url: /collection/acid-wash
          - listitem [ref=e300]:
            - link "JDM" [ref=e301] [cursor=pointer]:
              - /url: /collection/jdm
          - listitem [ref=e302]:
            - link "Tees" [ref=e303] [cursor=pointer]:
              - /url: /shop
      - generic [ref=e304]:
        - heading "Help" [level=3] [ref=e305]
        - list [ref=e306]:
          - listitem [ref=e307]:
            - link "Size guide" [ref=e308] [cursor=pointer]:
              - /url: /size-guide
          - listitem [ref=e309]:
            - link "Shipping & delivery" [ref=e310] [cursor=pointer]:
              - /url: /shipping-policy
          - listitem [ref=e311]:
            - link "Returns & exchanges" [ref=e312] [cursor=pointer]:
              - /url: /return-policy
          - listitem [ref=e313]:
            - link "FAQs" [ref=e314] [cursor=pointer]:
              - /url: /faq
          - listitem [ref=e315]:
            - link "Contact us" [ref=e316] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e317]:
        - heading "My Genki" [level=3] [ref=e318]
        - list [ref=e319]:
          - listitem [ref=e320]:
            - link "Dashboard" [ref=e321] [cursor=pointer]:
              - /url: /my-account/dashboard
          - listitem [ref=e322]:
            - link "My orders" [ref=e323] [cursor=pointer]:
              - /url: /my-account/orders
          - listitem [ref=e324]:
            - link "Wishlist" [ref=e325] [cursor=pointer]:
              - /url: /wishlist
          - listitem [ref=e326]:
            - link "Rewards" [ref=e327] [cursor=pointer]:
              - /url: /rewards
          - listitem [ref=e328]:
            - link "Behind the print" [ref=e329] [cursor=pointer]:
              - /url: /behind-the-print/nishikigoi
      - generic [ref=e330]:
        - heading "Follow us" [level=3] [ref=e331]
        - list [ref=e332]:
          - listitem [ref=e333]:
            - link "Instagram" [ref=e334] [cursor=pointer]:
              - /url: https://instagram.com/genkiwardrobelk
          - listitem [ref=e337]:
            - link "TikTok" [ref=e338] [cursor=pointer]:
              - /url: https://www.tiktok.com/@genkiwardrobelk
          - listitem [ref=e341]:
            - link "Facebook" [ref=e342] [cursor=pointer]:
              - /url: https://facebook.com/genkiwardrobelk
          - listitem [ref=e345]:
            - link "WhatsApp" [ref=e346] [cursor=pointer]:
              - /url: https://wa.me/94701002922
    - region "Legal" [ref=e349]:
      - generic [ref=e350]: © 2027 Genki Wardrobe
      - list [ref=e351]:
        - listitem [ref=e352]:
          - link "Privacy policy" [ref=e353] [cursor=pointer]:
            - /url: /privacy-policy
        - listitem [ref=e354]:
          - link "Terms & conditions" [ref=e355] [cursor=pointer]:
            - /url: /terms-and-conditions
        - listitem [ref=e356]:
          - link "Rewards policy" [ref=e357] [cursor=pointer]:
            - /url: /loyalty-policy
      - button "Back to top" [ref=e358] [cursor=pointer]
  - status [ref=e361]
  - alert [ref=e362]
```

# Test source

```ts
  180 |     if (sizeId) {
  181 |       const label = this.page.locator(`label[for="${sizeId}"]`);
  182 |       if (await label.isVisible().catch(() => false)) {
  183 |         await label.click();
  184 |         return this;
  185 |       }
  186 |     }
  187 | 
  188 |     await sizeInput.click({ force: true });
  189 |     return this;
  190 |   }
  191 | 
  192 |   async addToCart(): Promise<this> {
  193 |     await this.addToCartButton.click();
  194 |     return this;
  195 |   }
  196 | 
  197 |   async expectAddToCartVisible(): Promise<void> {
  198 |     await expect(this.addToCartButton).toBeVisible();
  199 |     await expect(this.addToCartButton).toBeEnabled();
  200 |   }
  201 | 
  202 |   async expectAddToCartOrOutOfStock(): Promise<void> {
  203 |     await expect(this.addToCartButton.or(this.outOfStockButton)).toBeVisible();
  204 |     if (await this.addToCartButton.isVisible().catch(() => false)) {
  205 |       await expect(this.addToCartButton).toBeEnabled();
  206 |       return;
  207 |     }
  208 |     await expect(this.outOfStockButton).toBeDisabled();
  209 |   }
  210 | 
  211 |   async expectSizeRequired(): Promise<void> {
  212 |     await expect(this.selectSizePrompt).toBeVisible();
  213 |     await expect(this.addToCartButton).toHaveCount(0);
  214 |   }
  215 | 
  216 |   async expectColorRequired(): Promise<void> {
  217 |     await expect(this.selectColorPrompt).toBeVisible();
  218 |     await expect(this.addToCartButton).toHaveCount(0);
  219 |   }
  220 | 
  221 |   async expectSizesHidden(): Promise<void> {
  222 |     await expect(this.sizeLabels).toHaveCount(0);
  223 |   }
  224 | 
  225 |   async expectSizesVisible(): Promise<void> {
  226 |     await expect(this.sizeLabels.first()).toBeVisible();
  227 |   }
  228 | 
  229 |   async selectFirstColor(): Promise<this> {
  230 |     await this.colorRadios.first().evaluate((el: HTMLInputElement) => el.click());
  231 |     await expect(
  232 |       this.sizeLabels.first().or(this.addToCartButton).or(this.outOfStockButton),
  233 |     ).toBeVisible();
  234 |     return this;
  235 |   }
  236 | 
  237 |   /**
  238 |    * Select color/size if the PDP requires them. Returns false when the variant is out of stock.
  239 |    */
  240 |   async tryEnableAddToCart(): Promise<boolean> {
  241 |     await this.expectProductDetailsVisible();
  242 | 
  243 |     if (await this.selectColorPrompt.isVisible().catch(() => false)) {
  244 |       await this.selectFirstColor();
  245 |     }
  246 | 
  247 |     const sizeByRole = this.page.getByRole('radio', { name: SIZE_RADIO_PATTERN }).first();
  248 |     await expect
  249 |       .poll(async () => {
  250 |         if (await this.outOfStockButton.isVisible().catch(() => false)) {
  251 |           return 'oos';
  252 |         }
  253 |         if (await this.addToCartButton.isVisible().catch(() => false)) {
  254 |           return 'atc';
  255 |         }
  256 |         if (
  257 |           (await sizeByRole.isVisible().catch(() => false)) ||
  258 |           (await this.sizeRadios.count()) > 0
  259 |         ) {
  260 |           return 'size';
  261 |         }
  262 |         return '';
  263 |       })
  264 |       .not.toBe('');
  265 | 
  266 |     if (await this.outOfStockButton.isVisible().catch(() => false)) {
  267 |       return false;
  268 |     }
  269 |     if (await this.addToCartButton.isVisible().catch(() => false)) {
  270 |       return true;
  271 |     }
  272 | 
  273 |     await this.selectFirstAvailableSize();
  274 |     await expect(this.addToCartButton.or(this.outOfStockButton)).toBeVisible();
  275 |     return this.addToCartButton.isVisible().catch(() => false);
  276 |   }
  277 | 
  278 |   async selectColor(color: string): Promise<this> {
  279 |     const input = this.page.locator(`input[name="product-color"][value="${color}" i]`).first();
> 280 |     await input.evaluate((el: HTMLInputElement) => el.click());
      |                 ^ TimeoutError: locator.evaluate: Timeout 15000ms exceeded.
  281 |     await expect(input).toBeChecked();
  282 |     await expect(this.sizeLabels.first()).toBeVisible();
  283 |     return this;
  284 |   }
  285 | 
  286 |   /** Highest-preference in-stock size for one color. Checkout rejects sizes the PDP still lets you add. */
  287 |   async bestInStockSize(color?: string, minimum = 1): Promise<string> {
  288 |     const variant = await this.purchasableVariant({
  289 |       color,
  290 |       minimum,
  291 |       allowColorFallback: !color,
  292 |     });
  293 |     return variant.size;
  294 |   }
  295 | 
  296 |   private async readVariantStock(): Promise<Map<string, Map<string, number>>> {
  297 |     const html = (await this.page.content()).replace(/\\"/g, '"');
  298 |     const pattern =
  299 |       /"color":"([^"]+)"[\s\S]{0,180}?"size":"([^"]+)"[\s\S]{0,500}?"availableQuantity":(\d+)/g;
  300 |     const byColor = new Map<string, Map<string, number>>();
  301 |     let match: RegExpExecArray | null;
  302 |     while ((match = pattern.exec(html))) {
  303 |       const color = match[1];
  304 |       const size = match[2];
  305 |       const quantity = Number(match[3]);
  306 |       const sizes = byColor.get(color) ?? new Map<string, number>();
  307 |       sizes.set(size, Math.max(sizes.get(size) ?? 0, quantity));
  308 |       byColor.set(color, sizes);
  309 |     }
  310 |     return byColor;
  311 |   }
  312 | 
  313 |   private colorKey(stock: Map<string, Map<string, number>>, color: string): string | undefined {
  314 |     const target = color.toLowerCase();
  315 |     return [...stock.keys()].find((key) => key.toLowerCase() === target);
  316 |   }
  317 | 
  318 |   async expectSelectedColor(color: string): Promise<void> {
  319 |     await expect(
  320 |       this.page.locator(`input[name="product-color"][value="${color}" i]`),
  321 |     ).toBeChecked();
  322 |   }
  323 | 
  324 |   async expectSingleColorLocked(color: string): Promise<void> {
  325 |     const input = this.page.locator(`input[name="product-color"][value="${color}" i]`);
  326 |     await expect(input).toBeChecked();
  327 |     await expect(input).toBeDisabled();
  328 |     await expect(this.colorRadios).toHaveCount(1);
  329 |     await expect(this.page.locator(`label[for="${color}"]`)).toBeVisible();
  330 |   }
  331 | 
  332 |   async expectColorOptions(colors: readonly string[]): Promise<void> {
  333 |     await expect(this.colorRadios).toHaveCount(colors.length);
  334 |     for (const color of colors) {
  335 |       await expect(this.page.locator(`label[for="${color}"]`)).toBeVisible();
  336 |     }
  337 |   }
  338 | 
  339 |   async expectColorAbsent(color: string): Promise<void> {
  340 |     await expect(this.page.locator(`input[name="product-color"][value="${color}" i]`)).toHaveCount(0);
  341 |   }
  342 | 
  343 |   async expectListedSizes(sizes: readonly string[]): Promise<void> {
  344 |     await expect(this.sizeLabels).toHaveText([...sizes]);
  345 |   }
  346 | 
  347 |   async expectSizeNotListed(size: string): Promise<void> {
  348 |     const listed = await this.getListedSizes();
  349 |     expect(listed.map((s) => s.trim().toUpperCase())).not.toContain(size.toUpperCase());
  350 |   }
  351 | 
  352 |   async expectDisplayedPrice(amount: number): Promise<void> {
  353 |     await expect(this.page.getByText(lkrAmountPattern(amount)).first()).toBeVisible();
  354 |   }
  355 | 
  356 |   async expectSizeChartDoesNotList(size: string): Promise<void> {
  357 |     await this.expectSizeChartVisible();
  358 |     const listed = await this.getListedSizes();
  359 |     expect(listed.map((s) => s.trim().toUpperCase())).not.toContain(size.toUpperCase());
  360 |     await expect(this.page.getByRole('img', { name: new RegExp(size, 'i') })).toHaveCount(0);
  361 |   }
  362 | 
  363 |   async wrappedSizeLabelRowGap(): Promise<number | null> {
  364 |     const boxes = await this.sizeLabels.evaluateAll((els) =>
  365 |       els.map((el) => {
  366 |         const rect = el.getBoundingClientRect();
  367 |         return { top: rect.top, bottom: rect.bottom };
  368 |       }),
  369 |     );
  370 |     if (boxes.length < 2) {
  371 |       return null;
  372 |     }
  373 |     const rowTolerance = 8;
  374 |     const firstTop = boxes[0].top;
  375 |     const firstRow = boxes.filter((box) => Math.abs(box.top - firstTop) <= rowTolerance);
  376 |     const nextRow = boxes.filter((box) => box.top > firstTop + rowTolerance);
  377 |     if (nextRow.length === 0) {
  378 |       return null;
  379 |     }
  380 |     const firstRowBottom = Math.max(...firstRow.map((box) => box.bottom));
```