# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: profile.spec.ts >> Profile >> should logout from the account sidebar
- Location: tests/profile.spec.ts:147:7

# Error details

```
Error: locator.scrollIntoViewIfNeeded: Element is not attached to the DOM
Call log:
  - attempting scroll into view action
    - waiting for element to be stable

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - alert [ref=f2e2]
  - region "Notifications alt+T"
  - banner [ref=f2e3]:
    - generic [ref=f2e6]:
      - generic [ref=f2e7]:
        - generic [ref=f2e8]:
          - text: Need Help? Call Us
          - link "(070) 100 29 22" [ref=f2e10] [cursor=pointer]:
            - /url: tel:0701002922
        - generic [ref=f2e11]: "|"
        - link "WhatsApp" [ref=f2e14] [cursor=pointer]:
          - /url: https://wa.me/94701002922
      - generic [ref=f2e15]:
        - link "Rewards" [ref=f2e17] [cursor=pointer]:
          - /url: /rewards
        - generic [ref=f2e18]: "|"
        - link "Account dashboard, signed in as Ashen" [ref=f2e20] [cursor=pointer]:
          - /url: /my-account/dashboard
          - generic [ref=f2e21]: Hi,
          - generic [ref=f2e22]: Ashen
        - generic [ref=f2e23]: "|"
        - button "Logout" [ref=f2e25] [cursor=pointer]
        - generic [ref=f2e26]: "|"
        - list [ref=f2e28]:
          - listitem [ref=f2e29]:
            - link "Genki Wardrobe on Facebook" [ref=f2e30] [cursor=pointer]:
              - /url: https://facebook.com/genkiwardrobelk
          - listitem [ref=f2e33]:
            - link "Genki Wardrobe on Instagram" [ref=f2e34] [cursor=pointer]:
              - /url: https://instagram.com/genkiwardrobelk
    - generic [ref=f2e40]:
      - link [ref=f2e42] [cursor=pointer]:
        - /url: /
        - img "Genki Wardrobe" [ref=f2e43]
      - navigation [ref=f2e44]:
        - list [ref=f2e45]:
          - listitem [ref=f2e46]:
            - link "Men" [ref=f2e47] [cursor=pointer]:
              - /url: /collection/men
            - text: →
          - listitem [ref=f2e48]:
            - link "Women" [ref=f2e49] [cursor=pointer]:
              - /url: /collection/women
            - text: →
          - listitem [ref=f2e50]:
            - link "Collections" [ref=f2e51] [cursor=pointer]:
              - /url: /collection
      - list [ref=f2e53]:
        - listitem [ref=f2e54]:
          - link "My account dashboard" [ref=f2e55] [cursor=pointer]:
            - /url: /my-account/dashboard
        - listitem [ref=f2e58]:
          - button "Open wishlist" [ref=f2e59] [cursor=pointer]
        - listitem [ref=f2e62]:
          - button "Open cart" [ref=f2e63] [cursor=pointer]
  - generic [ref=f2e72]:
    - group "5 / 5" [ref=f2e73]:
      - generic:
        - img "Pick a mood - Genki Wardrobe full collection"
      - generic [ref=f2e75]:
        - generic [ref=f2e76]: PICK
        - generic [ref=f2e77]: a
        - generic [ref=f2e78]: MOOD
    - group "1 / 5" [ref=f2e79]:
      - generic:
        - img "All about you - Genki Wardrobe collection"
      - generic [ref=f2e80]:
        - generic [ref=f2e81]: ALL
        - generic [ref=f2e82]: ABOUT
        - generic [ref=f2e83]: YOU
    - group "2 / 5" [ref=f2e84]:
      - generic:
        - img "Premium clothing redefined - Genki Wardrobe"
      - generic [ref=f2e85]:
        - generic [ref=f2e86]: PREMIUM
        - generic [ref=f2e87]: CLOTHING
        - generic [ref=f2e88]: REDEFINED.
    - group "3 / 5" [ref=f2e89]:
      - generic:
        - img "Anime unlocked - Genki Wardrobe anime collection"
      - generic [ref=f2e90]:
        - generic [ref=f2e91]: ANIME
        - generic [ref=f2e92]: UNLOCKED.
    - group "4 / 5" [ref=f2e93]:
      - generic:
        - img "Bold and vibrant - Genki Wardrobe jerseys"
      - generic [ref=f2e94]:
        - generic [ref=f2e95]: BOLD
        - generic [ref=f2e96]: "&"
        - generic [ref=f2e97]: VIBRANT
    - group "5 / 5" [ref=f2e98]:
      - generic:
        - img "Pick a mood - Genki Wardrobe full collection"
      - generic [ref=f2e100]:
        - generic [ref=f2e101]: PICK
        - generic [ref=f2e102]: a
        - generic [ref=f2e103]: MOOD
    - group "1 / 5" [ref=f2e104]:
      - generic:
        - img "All about you - Genki Wardrobe collection"
      - generic [ref=f2e105]:
        - generic [ref=f2e106]: ALL
        - generic [ref=f2e107]: ABOUT
        - generic [ref=f2e108]: YOU
  - generic [ref=f2e115]:
    - group "1 / 5" [ref=f2e116]:
      - img "Anime" [ref=f2e118]
      - link [ref=f2e119] [cursor=pointer]:
        - /url: /collection/anime
    - group "2 / 5" [ref=f2e120]:
      - img "Culture" [ref=f2e122]
      - link [ref=f2e123] [cursor=pointer]:
        - /url: /collection/culture
    - group "3 / 5" [ref=f2e124]:
      - img "Originals" [ref=f2e126]
      - link [ref=f2e127] [cursor=pointer]:
        - /url: /collection/originals
    - group "4 / 5" [ref=f2e128]:
      - img "JDM" [ref=f2e130]
      - link [ref=f2e131] [cursor=pointer]:
        - /url: /collection/jdm
    - group "5 / 5" [ref=f2e132]:
      - img "Kawaii" [ref=f2e134]
      - link [ref=f2e135] [cursor=pointer]:
        - /url: /collection/kawaii
  - generic [ref=f2e136]:
    - heading "Cultural Threads for Every Mood" [level=2] [ref=f2e137]
    - paragraph [ref=f2e138]: カラダとココロに、フィットするスタイル。
  - generic [ref=f2e141]:
    - generic [ref=f2e143]:
      - link [ref=f2e145] [cursor=pointer]:
        - /url: /products/akatsuki-collage-oversized-tee
        - img "Akatsuki Collage Oversized Tee in Black, back view, worn by a male model" [ref=f2e146]
        - img "Akatsuki Collage Oversized Tee in Black, worn by a male and a female model" [ref=f2e147]
      - generic [ref=f2e150]:
        - heading [level=3] [ref=f2e152]:
          - link "Akatsuki Collage Oversized Tee" [ref=f2e153] [cursor=pointer]:
            - /url: /products/akatsuki-collage-oversized-tee
        - generic [ref=f2e154]: LKR 3390.00
    - generic [ref=f2e157]:
      - link [ref=f2e159] [cursor=pointer]:
        - /url: /products/toji-sorcerer-killer-oversized-tee
        - img "Toji Sorcerer Killer Oversized Tee in Black, back view, worn by a female model" [ref=f2e160]
        - img "Toji Sorcerer Killer Oversized Tee in Black, worn by a male and a female model" [ref=f2e161]
      - generic [ref=f2e164]:
        - heading [level=3] [ref=f2e166]:
          - link "Toji Sorcerer Killer Oversized Tee" [ref=f2e167] [cursor=pointer]:
            - /url: /products/toji-sorcerer-killer-oversized-tee
        - generic [ref=f2e168]: LKR 3390.00
    - generic [ref=f2e171]:
      - link [ref=f2e173] [cursor=pointer]:
        - /url: /products/gojo-the-honored-one-oversized-tee
        - img "Gojo The Honored One Oversized Tee in Black, straight-on back view, worn by a male model" [ref=f2e174]
        - img "Gojo The Honored One Oversized Tee in White, worn by a male and a female model" [ref=f2e175]
      - generic [ref=f2e178]:
        - heading [level=3] [ref=f2e180]:
          - link "Gojo The Honored One Oversized Tee" [ref=f2e181] [cursor=pointer]:
            - /url: /products/gojo-the-honored-one-oversized-tee
        - generic [ref=f2e182]: LKR 3390.00
    - generic [ref=f2e185]:
      - link [ref=f2e187] [cursor=pointer]:
        - /url: /products/akaza-acid-wash-oversized-tee
        - img "Akaza Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=f2e188]
        - img "Akaza Acid Wash Oversized Tee in Brown" [ref=f2e189]
      - generic [ref=f2e192]:
        - heading [level=3] [ref=f2e194]:
          - link "Akaza Acid Wash Oversized Tee" [ref=f2e195] [cursor=pointer]:
            - /url: /products/akaza-acid-wash-oversized-tee
        - generic [ref=f2e196]: LKR 4490.00
    - generic [ref=f2e199]:
      - link [ref=f2e201] [cursor=pointer]:
        - /url: /products/eren-shingeki-oversized-tee
        - img "Eren Shingeki Oversized Tee in Black, worn by a male and a female model" [ref=f2e202]
        - img "Eren Shingeki Oversized Tee in Black, back view, worn by a female model" [ref=f2e203]
      - generic [ref=f2e206]:
        - heading [level=3] [ref=f2e208]:
          - link "Eren Shingeki Oversized Tee" [ref=f2e209] [cursor=pointer]:
            - /url: /products/eren-shingeki-oversized-tee
        - generic [ref=f2e210]: LKR 3390.00
    - generic [ref=f2e213]:
      - link [ref=f2e215] [cursor=pointer]:
        - /url: /products/spike-space-cowboy-oversized-tee
        - img "Spike Space Cowboy Oversized Tee in Black, worn by a male and a female model" [ref=f2e216]
        - img "Spike Space Cowboy Oversized Tee in Black, back view, worn by a female model" [ref=f2e217]
      - generic [ref=f2e220]:
        - heading [level=3] [ref=f2e222]:
          - link "Spike Space Cowboy Oversized Tee" [ref=f2e223] [cursor=pointer]:
            - /url: /products/spike-space-cowboy-oversized-tee
        - generic [ref=f2e224]: LKR 3390.00
    - generic [ref=f2e227]:
      - link [ref=f2e229] [cursor=pointer]:
        - /url: /products/hinata-fly-high-oversized-tee
        - img "Hinata Fly High Oversized Tee in White, back view, worn by a female model" [ref=f2e230]
        - img "Hinata Fly High Oversized Tee in Black, back view, worn by a male model" [ref=f2e231]
      - generic [ref=f2e234]:
        - heading [level=3] [ref=f2e236]:
          - link "Hinata Fly High Oversized Tee" [ref=f2e237] [cursor=pointer]:
            - /url: /products/hinata-fly-high-oversized-tee
        - generic [ref=f2e238]: LKR 3390.00
    - generic [ref=f2e241]:
      - link [ref=f2e243] [cursor=pointer]:
        - /url: /products/zoro-pirate-hunter-oversized-tee
        - img "Zoro Pirate Hunter Oversized Tee in White, worn by a male and a female model" [ref=f2e244]
        - img "Zoro Pirate Hunter Oversized Tee in White, back view, worn by a male model" [ref=f2e245]
      - generic [ref=f2e248]:
        - heading [level=3] [ref=f2e250]:
          - link "Zoro Pirate Hunter Oversized Tee" [ref=f2e251] [cursor=pointer]:
            - /url: /products/zoro-pirate-hunter-oversized-tee
        - generic [ref=f2e252]: LKR 3390.00
    - generic [ref=f2e255]:
      - link [ref=f2e257] [cursor=pointer]:
        - /url: /products/shinobu-acid-wash-oversized-tee
        - img "Shinobu Acid Wash Oversized Tee in Black, back view, worn by a female model" [ref=f2e258]
        - img "Shinobu Acid Wash Oversized Tee in Pink, back view, worn by a female model" [ref=f2e259]
      - generic [ref=f2e262]:
        - heading [level=3] [ref=f2e264]:
          - link "Shinobu Acid Wash Oversized Tee" [ref=f2e265] [cursor=pointer]:
            - /url: /products/shinobu-acid-wash-oversized-tee
        - generic [ref=f2e266]: LKR 4490.00
    - generic [ref=f2e269]:
      - link [ref=f2e271] [cursor=pointer]:
        - /url: /products/rengoku-acid-wash-oversized-tee
        - img "Rengoku Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=f2e272]
        - img "Rengoku Acid Wash Oversized Tee in Black" [ref=f2e273]
      - generic [ref=f2e276]:
        - heading [level=3] [ref=f2e278]:
          - link "Rengoku Acid Wash Oversized Tee" [ref=f2e279] [cursor=pointer]:
            - /url: /products/rengoku-acid-wash-oversized-tee
        - generic [ref=f2e280]: LKR 4490.00
    - generic [ref=f2e283]:
      - link [ref=f2e285] [cursor=pointer]:
        - /url: /products/muichiro-acid-wash-oversized-tee
        - img "Muichiro Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=f2e286]
        - img "Muichiro Acid Wash Oversized Tee in Black" [ref=f2e287]
      - generic [ref=f2e290]:
        - heading [level=3] [ref=f2e292]:
          - link "Muichiro Acid Wash Oversized Tee" [ref=f2e293] [cursor=pointer]:
            - /url: /products/muichiro-acid-wash-oversized-tee
        - generic [ref=f2e294]: LKR 4490.00
    - generic [ref=f2e297]:
      - link [ref=f2e299] [cursor=pointer]:
        - /url: /products/kokushibo-acid-wash-oversized-tee
        - img "Kokushibo Acid Wash Oversized Tee in Ash, back view, worn by a male model" [ref=f2e300]
        - img "Kokushibo Acid Wash Oversized Tee in Brown" [ref=f2e301]
      - generic [ref=f2e304]:
        - heading [level=3] [ref=f2e306]:
          - link "Kokushibo Acid Wash Oversized Tee" [ref=f2e307] [cursor=pointer]:
            - /url: /products/kokushibo-acid-wash-oversized-tee
        - generic [ref=f2e308]: LKR 4490.00
    - generic [ref=f2e311]:
      - link [ref=f2e313] [cursor=pointer]:
        - /url: /products/gyomei-acid-wash-oversized-tee
        - img "Gyomei Acid Wash Oversized Tee in Black, back view, worn by a male model" [ref=f2e314]
        - img "Gyomei Acid Wash Oversized Tee in Purple" [ref=f2e315]
      - generic [ref=f2e318]:
        - heading [level=3] [ref=f2e320]:
          - link "Gyomei Acid Wash Oversized Tee" [ref=f2e321] [cursor=pointer]:
            - /url: /products/gyomei-acid-wash-oversized-tee
        - generic [ref=f2e322]: LKR 4490.00
    - generic [ref=f2e325]:
      - link [ref=f2e327] [cursor=pointer]:
        - /url: /products/giyu-acid-wash-oversized-tee
        - img "Giyu Acid Wash Oversized Tee in Brown, back view, worn by a male model" [ref=f2e328]
        - img "Giyu Acid Wash Oversized Tee in Ash" [ref=f2e329]
      - generic [ref=f2e332]:
        - heading [level=3] [ref=f2e334]:
          - link "Giyu Acid Wash Oversized Tee" [ref=f2e335] [cursor=pointer]:
            - /url: /products/giyu-acid-wash-oversized-tee
        - generic [ref=f2e336]: LKR 4490.00
    - generic [ref=f2e339]:
      - link [ref=f2e341] [cursor=pointer]:
        - /url: /products/doma-acid-wash-oversized-tee
        - img "Doma Acid Wash Oversized Tee in Black, back view, worn by a male model" [ref=f2e342]
        - img "Doma Acid Wash Oversized Tee in Brown" [ref=f2e343]
      - generic [ref=f2e346]:
        - heading [level=3] [ref=f2e348]:
          - link "Doma Acid Wash Oversized Tee" [ref=f2e349] [cursor=pointer]:
            - /url: /products/doma-acid-wash-oversized-tee
        - generic [ref=f2e350]: LKR 4490.00
  - generic [ref=f2e356]:
    - generic [ref=f2e357]:
      - heading "FREE SHIPPING" [level=4] [ref=f2e358]
      - paragraph [ref=f2e360]: On all orders of LKR 5,000 or more
    - generic [ref=f2e361]:
      - heading "HASSLE FREE EXCHANGES" [level=4] [ref=f2e362]
      - generic [ref=f2e363]:
        - paragraph [ref=f2e364]:
          - text: Doesn't fit your size -
          - link "Exchange!" [ref=f2e365] [cursor=pointer]:
            - /url: /return-policy
        - paragraph [ref=f2e366]: "*conditions apply"
    - generic [ref=f2e368]:
      - heading "SECURE PAYMENT" [level=4] [ref=f2e369]
      - img "Accepted payment methods" [ref=f2e371]
  - contentinfo [ref=f2e372]:
    - generic [ref=f2e374]:
      - generic [ref=f2e375]:
        - img "Genki Wardrobe" [ref=f2e377]
        - generic [ref=f2e378]:
          - text: © 2026
          - link "| Genki" [ref=f2e379] [cursor=pointer]:
            - /url: /
          - generic [ref=f2e380]: All Rights Reserved
      - generic [ref=f2e381]:
        - heading "INFO" [level=5] [ref=f2e382]
        - navigation [ref=f2e383]:
          - list [ref=f2e384]:
            - listitem [ref=f2e385]:
              - link "About us" [ref=f2e386] [cursor=pointer]:
                - /url: /about-us
            - listitem [ref=f2e387]:
              - link "Contact" [ref=f2e388] [cursor=pointer]:
                - /url: /about-us#contact
            - listitem [ref=f2e389]:
              - link "Privacy Policy" [ref=f2e390] [cursor=pointer]:
                - /url: /privacy-policy
            - listitem [ref=f2e391]:
              - link "Terms and Conditions" [ref=f2e392] [cursor=pointer]:
                - /url: /terms-and-conditions
      - generic [ref=f2e393]:
        - heading "USEFUL LINKS" [level=5] [ref=f2e394]
        - navigation [ref=f2e395]:
          - list [ref=f2e396]:
            - listitem [ref=f2e397]:
              - link "Rewards" [ref=f2e398] [cursor=pointer]:
                - /url: /rewards
            - listitem [ref=f2e399]:
              - link "Returns" [ref=f2e400] [cursor=pointer]:
                - /url: /return-policy
            - listitem [ref=f2e401]:
              - link "Shipping & Delivery" [ref=f2e402] [cursor=pointer]:
                - /url: /shipping-policy
            - listitem [ref=f2e403]:
              - link "Size guide" [ref=f2e404] [cursor=pointer]:
                - /url: /size-guide
            - listitem [ref=f2e405]:
              - link "FAQs" [ref=f2e406] [cursor=pointer]:
                - /url: /faq
      - generic [ref=f2e407]:
        - heading "FOLLOW US ON" [level=5] [ref=f2e408]
        - navigation [ref=f2e409]:
          - list [ref=f2e410]:
            - listitem [ref=f2e411]:
              - link "Facebook" [ref=f2e412] [cursor=pointer]:
                - /url: https://facebook.com/genkiwardrobelk
            - listitem [ref=f2e415]:
              - link "Instagram" [ref=f2e416] [cursor=pointer]:
                - /url: https://instagram.com/genkiwardrobelk
            - listitem [ref=f2e419]:
              - link "TikTok" [ref=f2e420] [cursor=pointer]:
                - /url: https://www.tiktok.com/@genkiwardrobelk
            - listitem [ref=f2e423]:
              - link "WhatsApp" [ref=f2e424] [cursor=pointer]:
                - /url: https://wa.me/94701002922
      - generic [ref=f2e428]:
        - heading "Subscribe." [level=2] [ref=f2e429]
        - paragraph [ref=f2e430]: Get the latest drops, exclusive offers, and style updates.
        - generic [ref=f2e433]:
          - textbox "Email address" [ref=f2e434]:
            - /placeholder: Your email address
          - button "Subscribe to newsletter" [disabled] [ref=f2e435]
```

# Test source

```ts
  3   | import { ToastType } from '@constants/payment';
  4   | import { Timeouts } from '@constants/timeouts';
  5   | import { escapeRegExp } from '@helpers/string';
  6   | import { AppRoutes } from '@constants/routes';
  7   | import { BasePage } from '@pages/BasePage';
  8   | 
  9   | export class Header extends BasePage {
  10  |   private readonly root: Locator;
  11  |   private readonly desktopNav: Locator;
  12  |   private readonly logoLink: Locator;
  13  |   private readonly navMen: Locator;
  14  |   private readonly navWomen: Locator;
  15  |   private readonly navCollections: Locator;
  16  |   private readonly phoneLink: Locator;
  17  |   private readonly whatsappLink: Locator;
  18  |   private readonly loginLink: Locator;
  19  |   private readonly accountLink: Locator;
  20  |   private readonly logoutLink: Locator;
  21  |   private readonly facebookLink: Locator;
  22  |   private readonly instagramLink: Locator;
  23  |   private readonly cartButton: Locator;
  24  |   private readonly wishlistButton: Locator;
  25  |   private readonly mobileMenuButton: Locator;
  26  |   private readonly mobileMenu: Locator;
  27  | 
  28  |   constructor(page: Page) {
  29  |     super(page);
  30  | 
  31  |     this.root = page.locator('header.topbar-shadow');
  32  |     this.desktopNav = page.locator('nav.header-content__navigation');
  33  |     this.logoLink = this.root.locator('.header-content__logo').getByRole('link');
  34  | 
  35  |     this.navMen = this.desktopNav.getByRole('link', { name: /^men$/i });
  36  |     this.navWomen = this.desktopNav.getByRole('link', { name: /^women$/i });
  37  |     this.navCollections = this.desktopNav.getByRole('link', { name: /^collections$/i });
  38  | 
  39  |     this.phoneLink = this.root.getByRole('link', { name: /\(070\)\s*100\s*29\s*22/ });
  40  |     this.whatsappLink = this.root.getByRole('link', { name: /^whatsapp$/i });
  41  |     this.loginLink = this.root.getByRole('link', { name: /^login$/i });
  42  |     this.accountLink = this.root.getByRole('link', { name: /signed in as/i });
  43  |     this.logoutLink = this.root.getByRole('button', { name: /^logout$/i });
  44  |     this.facebookLink = this.root.getByRole('link', { name: /facebook/i });
  45  |     this.instagramLink = this.root.getByRole('link', { name: /instagram/i });
  46  | 
  47  |     this.cartButton = this.root.getByRole('button', { name: /open cart/i });
  48  |     this.wishlistButton = this.root.getByRole('button', { name: /open wishlist/i });
  49  |     this.mobileMenuButton = this.root.getByRole('button', { name: /open menu/i });
  50  |     this.mobileMenu = page.locator('.offcanvas-mobile-menu');
  51  |   }
  52  | 
  53  |   get navMenLink(): Locator {
  54  |     return this.navMen;
  55  |   }
  56  | 
  57  |   get navCollectionsLink(): Locator {
  58  |     return this.navCollections;
  59  |   }
  60  | 
  61  |   get logo(): Locator {
  62  |     return this.logoLink;
  63  |   }
  64  | 
  65  |   async openHome(): Promise<this> {
  66  |     await this.goto(AppRoutes.Home);
  67  |     return this;
  68  |   }
  69  | 
  70  |   async expectTopBarVisible(): Promise<void> {
  71  |     await expect(this.phoneLink).toBeVisible();
  72  |     await expect(this.whatsappLink).toBeVisible();
  73  |     await expect(this.facebookLink).toBeVisible();
  74  |     await expect(this.instagramLink).toBeVisible();
  75  |   }
  76  | 
  77  |   async expectPrimaryNavVisible(): Promise<void> {
  78  |     await expect(this.logoLink).toBeVisible();
  79  |     await expect(this.navMen).toBeVisible();
  80  |     await expect(this.navWomen).toBeVisible();
  81  |     await expect(this.navCollections).toBeVisible();
  82  |     await expect(this.cartButton).toBeVisible();
  83  |     await expect(this.wishlistButton).toBeVisible();
  84  |   }
  85  | 
  86  |   async expectUtilityHref(name: string, href: string, target?: string): Promise<void> {
  87  |     const link = this.utilityLink(name);
  88  |     await expect(link).toBeVisible();
  89  |     await expect(link).toHaveAttribute('href', href);
  90  |     if (target) {
  91  |       await expect(link).toHaveAttribute('target', target);
  92  |     }
  93  |   }
  94  | 
  95  |   async clickLogin(): Promise<void> {
  96  |     await this.loginLink.click();
  97  |     await this.waitForPageLoad();
  98  |     await this.acceptCookiesIfVisible();
  99  |   }
  100 | 
  101 |   async revealHeader(): Promise<void> {
  102 |     await this.page.evaluate(() => window.scrollTo(0, 0));
> 103 |     await this.root.scrollIntoViewIfNeeded();
      |                     ^ Error: locator.scrollIntoViewIfNeeded: Element is not attached to the DOM
  104 |   }
  105 | 
  106 |   async expectLoggedOut(): Promise<void> {
  107 |     await this.revealHeader();
  108 |     await expect(this.loginLink).toBeVisible({ timeout: Timeouts.Assertion });
  109 |     await expect(this.logoutLink).toHaveCount(0);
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
```