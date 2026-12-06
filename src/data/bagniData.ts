export type PageRoute = 'home' | 'destinations' | 'experiences';

export type RegionFilter = 'all' | 'italy' | 'greece' | 'spain';

export type ExperienceFilter = 'all' | 'coves' | 'sunbeds' | 'dining';

export interface DestinationItem {
  id: string;
  name: string;
  region: Exclude<RegionFilter, 'all'>;
  regionLabel: string;
  countryEyebrow: string;
  experience: Exclude<ExperienceFilter, 'all'>;
  experienceLabel: string;
  description: string;
  coordinates: string;
  clubName: string;
  featuredOnHome: boolean;
  imageUrl: string;
  imageAlt: string;
}

export interface ExperienceSpec {
  label: string;
  value: string;
}

export interface SignatureExperience {
  id: string;
  anchorId: string;
  eyebrow: string;
  jumpLabel: string;
  title: string;
  homeDescription: string;
  detailDescription: string;
  homeActionLabel: string;
  detailActionLabel: string;
  specs: ExperienceSpec[];
  imageUrl: string;
  imageAlt: string;
  reverseLayout?: boolean;
}

export interface SeasonalActivity {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrCe2b5FQCxWpt8OU-bdysU5IGNn0aIOLrLISCjg7xkDukRqcYbkbxQBSTso7QWEJB1Qg8K3z5BJN2d_FWNB7mQd8PQJioqUeUgY2QEKYqxT-qxIr1A24g_X-edppSIoGknKnJQAbki6xxqWnxSmo2VVvtg5yfsXOAT0GlpM56ktmrSVEZeqDQZSrDnDDfKqbaXYw0TT6YHLQeMqlrV3NhyOcDUf3KJCaBVh-mcDtzWWv_uYN6-fTRvuu0Xqh5EF',
  alt: 'Sunlit Mediterranean sandy beach with a cobalt-blue-and-white striped sun umbrella and teak sunbed overlooking the calm sea',
  captionLeft: 'Fig. 01 — Bagni di Tiberio',
  captionRight: "40°33'N 14°14'E",
};

export const ABOUT_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrDR1v-YJQpFSdT17FPJ5R5Xy2VMLi40p9qUnE565QhWtijoe0pvo9KVClqdG3glr8_PUcYjt4rcSOwy4UGeWrUahA-NUUS1OZ285OwTk5PulbrTOJBSJXQ0synjT85YMMJz5hJ2klcwOIlLn73zYzXsfxK_QPv0vkW1QGxneKMZN3FawBej9ovdU9hNfizn4rjuH1eE2oSDZobyJugU-taLaOsYPBc5Ek2uKQY3zmQO4YuSsKCoNB0MjcWopVI5',
  alt: 'Straw sun hat and cream linen towel resting on a teak sunbed beside a terracotta wall overlooking the sea',
};

export const SIGNATURE_EXPERIENCES: SignatureExperience[] = [
  {
    id: 'beachside-escapes',
    anchorId: 'beachside-escapes',
    eyebrow: '01 / Private Coves',
    jumpLabel: '01 · Beachside Escapes',
    title: 'Beachside Escapes',
    homeDescription:
      'Secluded stretches of Mediterranean limestone and calm turquoise water curated for unhurried afternoons away from the crowd.',
    detailDescription:
      'Set along sheltered limestone inlets accessible by coastal path or tender, our private coves preserve the quiet rhythm of the Mediterranean—offering calm swimming waters and natural shade beneath coastal pines.',
    homeActionLabel: 'Discover Escapes',
    detailActionLabel: 'Reserve Cove Access',
    specs: [
      { label: 'Access', value: '09:00 — Sunset' },
      { label: 'Setting', value: 'Limestone Cove' },
      { label: 'Included', value: 'Boat Tender' },
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDsfTjkW_eHvJNpWnNs_6by1tfMDf5GwX460HVwOQGD7rwWYoYSDZmHEVZxs64cfKBz2-VRUP_BAhXTJHKzcGuYaxxDo3HCW8DL0zgPAofGBtlAp50z9GOGza7_G6nNbjDFfzx39MiYg9iN277xu7YVEEGtkJJ7a4VFlj-4WYP5rJRAWbxp8ufEUhdaGGRvzbv7HXI1tdUzBRKTAttdd0e6ZdACRicYAYfPw9EsoOjQDdTuxtnAlHkIst0WNt2xhg',
    imageAlt: 'Secluded Mediterranean cove with warm terracotta cliffs and cobalt sea',
  },
  {
    id: 'luxury-sunbeds',
    anchorId: 'luxury-sunbeds',
    eyebrow: '02 / Front Row Service',
    jumpLabel: '02 · Luxury Sunbeds',
    title: 'Luxury Sunbeds',
    homeDescription:
      'Hand-stitched striped canvas umbrellas, wide teak loungers, and chilled linen towels positioned steps from the shoreline.',
    detailDescription:
      'Wide teak loungers dressed in unbleached cream linen beneath our signature cobalt-and-white striped parasols. Attentive beachside service brings chilled water, fresh fruit, and shaded afternoon comfort.',
    homeActionLabel: 'Reserve a Lounger',
    detailActionLabel: 'Reserve Front-Row Sunbed',
    specs: [
      { label: 'Placement', value: 'First & Second Row' },
      { label: 'Textiles', value: 'Italian Linen' },
      { label: 'Amenities', value: 'Chilled Towels' },
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBY5AKUwdHMwfNvN4FDBYCuBhsNezDxU7SDCqH26v33gWEgQW7KTjbXp5iucBlHdJIHLO_W8pyrWGPcqFhUAgGtBlcLK0yaqE1rOZrwiNzhfdLTpfJfRBwxcIGemWXxlW209f5RE1Y1u3CRAlLil_kwY7-2RahudtflI__sLpFzDfQDgt90e8MBCcmTmt1u0PQs4cshrs1c7vTUf6m3hVvGcmBzKzs9axIyuuBJFiDQbWaaiBejz88f1a7INg',
    imageAlt: 'Teak wooden luxury sunbeds with cream linen cushions and blue-and-white striped umbrellas',
    reverseLayout: true,
  },
  {
    id: 'coastal-dining',
    anchorId: 'coastal-dining',
    eyebrow: '03 / Seafront Table',
    jumpLabel: '03 · Coastal Dining',
    title: 'Coastal Dining',
    homeDescription:
      'Long sunlit lunches over handmade terracotta ceramics, wild-caught seafood, and chilled coastal vintages by the tide.',
    detailDescription:
      'Linen-draped tables set on sunlit stone terraces overlooking the tide. Our kitchen celebrates daily boat-landed fish, sun-ripened citrus, cold-pressed olive oil, and crisp coastal whites served on handmade terracotta.',
    homeActionLabel: 'Explore the Table',
    detailActionLabel: 'Request a Seafront Table',
    specs: [
      { label: 'Lunch', value: '12:30 — 16:00' },
      { label: 'Sunset Table', value: '19:00 — 22:30' },
      { label: 'Cuisine', value: 'Local Catch' },
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBekiFQYcE5xu3tn1QpW5fLVi05HW-SP63tgBDi_UE83dCN0ajxs7UcifBZDQi46-ze6UHUOfhHRS6ukTddZE_jkR9jHZQIjUvC2IlOZMiRVWCYUDNq2pSHHXVMAmvq3IdDSqdx3aHMLFksywT2Wus2SMHQqus9jfHdnkvMjb_-9IUaHmJT-hEBbRZUydvVbWf7Sp0ajgdJ-PXF4ZBHP_oCwO4da5SytZafETM2fr7H00rxtJtq9hru6rkA',
    imageAlt: 'Al fresco seaside dining table with linen, terracotta ceramics, and Mediterranean citrus',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'amalfi-coast',
    name: 'Amalfi Coast',
    region: 'italy',
    regionLabel: 'Italy',
    countryEyebrow: 'Campania, Italy',
    experience: 'coves',
    experienceLabel: 'Private Coves',
    description:
      'Terracotta cliffside terraces and private stone steps descending straight into deep cobalt coves.',
    coordinates: "40°38'N 14°36'E",
    clubName: 'Bagni Santa Croce',
    featuredOnHome: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrARvtwUQfvlUd2JNLHSgYsUpAqnsjII88xjAuCSXEKK24ox16BMEm4cXvVMAfYlseSPPqUhaooZAKBxOPE1DuHA5GD6GT6hzIbVxqkSl89L5tJ4eLYLTfehO4QFcm_2ZwIj2dZo1aAfr5ecZGyquGGcj0Lr_bCcpqS-xXe-FRzp9bMBWI7eCNyzL2zNnBSuALB_OACI6BstqRJ2vp6QOPelT_klCg5HvvnATK7313Z5a8ZR9BY',
    imageAlt: 'Amalfi Coast cliffside beach club with terracotta stone terraces and cobalt sea',
  },
  {
    id: 'capri',
    name: 'Capri',
    region: 'italy',
    regionLabel: 'Italy',
    countryEyebrow: 'Bay of Naples',
    experience: 'sunbeds',
    experienceLabel: 'Luxury Sunbeds',
    description:
      'Sun-warmed timber decks, striped parasols, and crystalline waters framed by ancient limestone stacks.',
    coordinates: "40°33'N 14°14'E",
    clubName: 'Bagni di Tiberio',
    featuredOnHome: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCi87LecEZQJJMAexK5xUkJC17uJSE5cm9K4e0Z-bNvnyGCEXVV0FMUYeuOQnBUMyYBx5GyuIJ06MqZbEcMTXg7Ks5sNathrpYLNecjCXTb0DtBZpyxAkH8S6BLsqnVezKY2qvEkrTTn2LHhpmJKtGJ5GTHYRQiGyjyiRXlJjzd8uCDk34y7bDVSHjPgag3I4r2F4Ibt-_etWMCfvPkptXqxFVTDTHsXgCPl_8BEF_gVZTO6Q',
    imageAlt: 'Capri seaside wooden deck with striped blue and white umbrellas over crystal water',
  },
  {
    id: 'taormina',
    name: 'Taormina',
    region: 'italy',
    regionLabel: 'Italy',
    countryEyebrow: 'Sicily, Italy',
    experience: 'dining',
    experienceLabel: 'Coastal Dining',
    description:
      'Golden crescent bays sheltered by terracotta hillside villas and serene late-afternoon Ionian tides.',
    coordinates: "37°51'N 15°18'E",
    clubName: 'Bagni Mazzarò',
    featuredOnHome: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBH-quDH1DIU3k8s5OhJypeb1H28_nqFv7PYh-0TyAl6pk56LB_tVwlQcdYI29HIsI_fRVh-4y-TyWQnjkw0_uaLfrT33PTdCyjvjwBotXizTZFpwU0YcAQXPT7Y3YAgAtcKDXT1x0-WSV68uMeFlnzvJoFWq4raYtv8gPOKvX8om0QW5TICmYKjW1WOxJA0gNwCMWzSCRuF53dlxz_pnIdp5fDNI7-jEaOrbDKEHJrz4yRX0U8tg',
    imageAlt: 'Taormina sandy bay with terracotta hillside villas and calm Mediterranean water',
  },
  {
    id: 'paros',
    name: 'Paros',
    region: 'greece',
    regionLabel: 'Greece',
    countryEyebrow: 'Cyclades, Greece',
    experience: 'coves',
    experienceLabel: 'Private Coves',
    description:
      'Quiet Aegean shores of fine warm sand, woven shade, and salt-kissed breezes from dawn to dusk.',
    coordinates: "37°05'N 25°09'E",
    clubName: 'Bagni Kolymbithres',
    featuredOnHome: true,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDMtrCwARVtVNUQ5W7mS4eE-RJje9kmcParS_UV1A1qFbg08nY7_kLatErfSPoj9cdU9Szv9aYAQlEUT_SNJpUoVP8fcEGSjRJUR_x6BR12rYCT-HzIPCBGqbCvs80w8e-C2ZAEwpdLT0wPU1Hax9A-hhBfYmak7rp3BN1_VdIi7nWmCY7C_cLGCHP5PqVUv0cYRkTiovN9d_O1mhpgdwNqoHj7tCeUBeATdrzcMrSgGK9Zbw',
    imageAlt: 'Paros sunlit Aegean sandy beach with natural stone and woven parasols',
  },
  {
    id: 'portofino',
    name: 'Portofino',
    region: 'italy',
    regionLabel: 'Italy',
    countryEyebrow: 'Liguria, Italy',
    experience: 'dining',
    experienceLabel: 'Coastal Dining',
    description:
      'Ligurian pine-shaded decks and harbor-side lunches framed by pastel terracotta facades.',
    coordinates: "44°18'N 09°12'E",
    clubName: 'Bagni Paraggi',
    featuredOnHome: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDMa7MCYdlTK3N3cGBEKw4r9pWed8SkS8zaUeDYZxZ_WzoYOuhaC8IOnnS0lWb0lccfX56G5UL0gpA_ax-9ljDtzkV9gYetU4tu6e22DFbRMRLvJ9fEVr5VrUvPA5SZi-h5QXTRQ6vDbtb7pIFgAMfPCyIj1IX8da8isiiDd945pdkgA28BGThOCu9P9pmTCb1z8yBXFYFdArOBUJxnXnLb9AXDIe-SiwzQ8YzFNSkXekQarhxWsEQL',
    imageAlt: 'Portofino harbor cove with terracotta pastel facades and wooden sun deck',
  },
  {
    id: 'costa-smeralda',
    name: 'Costa Smeralda',
    region: 'italy',
    regionLabel: 'Italy',
    countryEyebrow: 'Sardinia, Italy',
    experience: 'sunbeds',
    experienceLabel: 'Luxury Sunbeds',
    description:
      "Sculpted granite coves and wide cream-linen loungers set along Sardinia's luminous northern shore.",
    coordinates: "41°08'N 09°32'E",
    clubName: 'Bagni Romazzino',
    featuredOnHome: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA-rbicIgwCYV5BT7JD4Cl2GPzd11f6mD9I7h962jc2KYEcURoREpKw22aLnhvb0K8jKqcZSH0ShilIpqTQjBgTU63hkeiVIzlN_45aVTKlU9XcyT7lhpAYtE5Z4CRJm9fSmsK7E3vROjaKnZqAuUj0qZeCbewkfV47FbZBvbvCQmjr2Vj5f04a4kpwVRybDKnzsZaX8mrOei3NLjtJ7IlauaQ4Kgp_0sStnUFppAVASlsrNIw0kg',
    imageAlt: 'Costa Smeralda Sardinia sandy beach with granite boulders and cream linen sunbeds',
  },
  {
    id: 'cala-deia',
    name: 'Cala Deià',
    region: 'spain',
    regionLabel: 'Spain',
    countryEyebrow: 'Mallorca, Spain',
    experience: 'coves',
    experienceLabel: 'Private Coves',
    description:
      'Mallorcan stone steps, Tramuntana pine shade, and calm cobalt inlets tucked beneath rugged cliffs.',
    coordinates: "39°45'N 02°38'E",
    clubName: 'Bagni Tramuntana',
    featuredOnHome: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDBBIEgy18RpjJixnvi2wRK0Guz_Xzmlr-oY7qvv17JQKgyqXwvP0tOoXZL3cIAiy__s0iaVeO2HDnhB5eS39bZL0YkKkHrEqmyny9RbYVBH2Lr9Lx8iTThXgSdHuo2_NnexBXgxJdpsX9kiQaI9VrZ_peHhjY4QFzAay_Wpy4tKuSvWzeXarBss5vRsEBKdyLkzKri5PBXPh97pmQ6Q8eM18kspqJ_W2CBjnRGQKN2bK56ZPZ2dQ',
    imageAlt: 'Cala Deia Mallorca rocky cove with terracotta stone steps and woven parasols',
  },
  {
    id: 'panarea',
    name: 'Panarea',
    region: 'italy',
    regionLabel: 'Italy',
    countryEyebrow: 'Aeolian Islands, Italy',
    experience: 'dining',
    experienceLabel: 'Coastal Dining',
    description:
      'Aeolian island terraces where aperitivo hour lingers over volcanic horizons and warm sea air.',
    coordinates: "38°38'N 15°04'E",
    clubName: 'Bagni Calajunco',
    featuredOnHome: false,
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAsLPgYJE-v4sYVESEz-dRik6BkDiru_jC8TRDrEOGtZB10NwyUFx5jshG8cgmN_PzVYPK0qPWkgKUToRRxfCLFx06_7bxQn2DjbPaL3bel4yeCwucCPD9hm0KtLzhBERyXWk9ZWs2QDZPybJD5LB51LZPzx677H-o5KwUFtytwfrwZowDMnsY1eNI2Lrk5w4BsvdmKGUPBCQ6HuXEUVlMQFBcDegd3iW3RjkNyUZ33j4pwV8MW',
    imageAlt: 'Panarea Aeolian Islands whitewashed terrace overlooking volcanic coast and deep cobalt sea',
  },
];

export const SEASONAL_ACTIVITIES: SeasonalActivity[] = [
  {
    id: 'boat-charter',
    eyebrow: '4 Hours · Up to 6 Guests',
    title: 'Wooden Day-Boat Charter',
    description:
      'Private mahogany boat excursions with captain along hidden grottos and calm swimming bays.',
    actionLabel: 'Inquire for Charter',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBLw0vbtJIwAo-OyXgVb9A5tNDYqy3sAXvlp-mJr6Kl_IPsMgUSg349n7KchpG9pBTCwP3nzRxPvlSXOcjS2QNSl8l9WpIRQo2JCCd3s7dVvy5K8nhZ22k91_446QY-4XaV8UJMCceLNdd_MUFu8NUHMYSgPd4s5-lwkQDH01g9jpmG_QrnvCacv22AM2Q6JhYLv_nSsYiCsPNtK1QL4_y6ififyxNOhG-6mbhAncQKHrTIEOl4D9GLJ7A',
    imageAlt: 'Classic mahogany wooden day boat anchored in a calm cobalt cove',
  },
  {
    id: 'golden-hour-aperitivo',
    eyebrow: '18:00 — 20:30 Daily',
    title: 'Golden Hour Aperitivo',
    description:
      'Botanical citrus spritzes, marinated olives, and warm focaccia served on the stone terrace at dusk.',
    actionLabel: 'Reserve Terrace',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDz5UHNYeQHMKcHajUZgZCNLYM35GL5550CF_-R4Zjv8d-yDxaqlQAWD6ziDzxC6SgOGr-es5hMI9kJnVZeeEhT4hbzqWZ5eJVSYGGas5GBZuS5v02linvaabc6CkRYQYRHNs68wPxGfeGfaJDhm8FIPuI-7c-DVxooBw3h258FQxiY1V_nDsOpiML1yQDqsEzHGc32hLWO4NUpUp_kSP0ydUr_ifejtnFehS0xCrMbOO7ecZ7B7C_00OvRMYO0',
    imageAlt: 'Two glasses of Mediterranean citrus aperitivo on a terracotta table overlooking the sea at golden hour',
  },
  {
    id: 'private-linen-cabana',
    eyebrow: 'Full Day · Up to 4 Guests',
    title: 'Private Linen Cabana',
    description:
      'An architectural open-air pavilion draped in sheer linen with twin daybeds and private sea access.',
    actionLabel: 'Reserve Cabana',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBqio2MBa1y9PYHlz1aw-8iyJDVqv1RwI2Qp7OSCzus1pm9l6IPsUGlvl429MKlD1xUXhYTwk5xpaBuICKT6ZvaBATjuiYTvpUEsVOc07MWRIRbhlrASHkbLn5BnOrOJd9uMxxLzITJ8zvTO-ldMePeeiezDwQmOGGl0bAPGAN8p2Qa6XCp70y5x2uZirLXy8NmDLc4tM_qevWQMuOsWgsIGsJKZYi0hDRasWx4M-zTUUZgQPMdmVRO7TPIcA',
    imageAlt: 'Open-air coastal cabana draped in cream linen curtains with teak daybeds beside the sea',
  },
];

export const RESERVATION_EXPERIENCES = [
  'Luxury Sunbeds',
  'Beachside Escapes',
  'Coastal Dining',
  'Wooden Day-Boat Charter',
  'Golden Hour Aperitivo',
  'Private Linen Cabana',
] as const;
