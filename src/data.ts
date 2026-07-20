import { Product, Category } from './types';

export const categories: Category[] = [
  {
    id: 'dresses',
    name: 'Dresses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAvr5jZdjjDA_dIZso3ms0_gfc35BmMTr4P8Zo1Msu9tdQ_S7c-U17i21tzypr5nxmB4cmD3Y9f_qhQgnfq5Armk3aPJuwuf2FiNBak3zVkfUEu7ZEi1OpeV-DUekdi9dGMSc2f0nKuSKnvEi6smPaQ2WPNMKl8iUFvxmk6yxNPSeBIaXhzmCXpgSaRy6CxudtH7_Q_kiIwE4fLa0CmpQcNrQmZ0UALdYSEsJXg8F_P6l2XqFpklvIJanxz-3zslYXMu5JuiTUDFnx',
    count: 24
  },
  {
    id: 'tops',
    name: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDeWlVt7FtIMCNI_8OkymLHjLM1XquOU2nKskWr0cdvjIc4L1bpbC72nsJ3iP7V9z9wjaPdAhU28k3WTLPnnZvSrYnvtalMR-HKSSQedgdsk14oHwVpWSQZ8Puh9rRBqvaXcOy9rZ3-zD_UZEQhtdCu2So0OmOcq26WRMjk1Rl5zLPPOOJACNhaY_-oDvh6x6T3dD2OMcmDGoKXC0GRYwGuZZNEdRXl6G3FgTueMcmkPKzhz9VLQSqcnHiwobjhlJcL9EyG7vtcw3zd',
    count: 28
  },
  {
    id: 'outerwear',
    name: 'Outerwear',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJOp4WvOjENJJjddz-hs2WaY0onythSN_bjtPSmOSIBNF1hVU1AARVtjui9kWuJn64-5AoqN8tYu1RaXnxtNdR0lqGx2c96qVFQ0dNW6to4-FReioWZ-vk5KFhfSSb8W6UDqTEcTEOhwxeNw8VZvhOUyxTRoKMMpCyCi_cvsXzM4SMOTRy-pAzFICpI_OzSTz2cmZM8lJWhagoOuKjcaG9jCkRnY1_ZrlFNqOuMk5C9ws5Auwou9bbVtKineqnuRPhHvsDpdbYJucX',
    count: 15
  },
  {
    id: 'accessories',
    name: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfaGZYpShEKKVpZqIWqBJG6RiqwZi4QQuchF2yIId4f64B7Rem6v_8lhZ4kfby7qz_WzvYx55xS-qkoJucUgkvjmt-2ywK2aejQB0F7rqB3OpePZHrB-uL_eUVlf8GsDqdlFCRKRElaWRG1mjqGTebLRd_jXgtKrgu-XBSBfyYVpNh6nABkZZmhASQl0hpbWube3MT-j9GwhhJJv64BBRrLCZrCg9i8QOrDLLfdTImvLQRx_7NA5PtZiQgkwqSG5lFveCf7vxCtpQW',
    count: 31
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Sculpted Silk Blend Coat',
    brand: 'VESSA Atelier',
    price: 240,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCioK7OelnIAghfcN2CywCmuJhItSYDaxXDlRcY0irtYIxti6itBM1QmC2sqVIVfOsFSFQkbMksmU4gcfFt8eb4sApOB8LOcNFpzBeIpD0QVoJDnqS4Jq27HHhx5rZ36BPIgLeA3vE-ARkbvLIufRfCSeyGSTEpjnwgw9rsIGQKHKTi-fZAcsrS6okYhi1vLM6z7T8Wkiyt2df8-zngUl3AXaRmI1N-w3wNIHqsocopQNUgvTO_lOkeISEIHzFuBXbu1xi5f8Zv2w1_',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCioK7OelnIAghfcN2CywCmuJhItSYDaxXDlRcY0irtYIxti6itBM1QmC2sqVIVfOsFSFQkbMksmU4gcfFt8eb4sApOB8LOcNFpzBeIpD0QVoJDnqS4Jq27HHhx5rZ36BPIgLeA3vE-ARkbvLIufRfCSeyGSTEpjnwgw9rsIGQKHKTi-fZAcsrS6okYhi1vLM6z7T8Wkiyt2df8-zngUl3AXaRmI1N-w3wNIHqsocopQNUgvTO_lOkeISEIHzFuBXbu1xi5f8Zv2w1_',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDSC_Q_xchJ9croAl-AzUnXw0Usvu0k9xxmJv_OCY7gzqyH-HOIS9s-fx2mK-JEGCXg8b_OTcskF_wiRkFj4D4OqqpPXIIkCqaqfPSidIg0FCEZ8l-sm96reRQUyXSucig_g4UBWka7B62TjSTlgsVapGJQXZndTQeLM3vHx-lhEtwCzN3l9jjw7q-aLjLmZ2ZbR_VZ_AXG23fxqlfb8lXxn7RTTFewTQfmkvcg9Hp7cpLHhwmC-mv4qCYIVdmEvdtXQ-khx17dJF1',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA3Q56bPE2ZJuBHilnQdA5sViBgRPaQkkMF_BmrM52H3azjw6D6vcfsoUb5-Yt9bkGqmS-ZYwVAHetUtBXilNEtopmZu7d4o00J2K_byigB7S0LQxwZ_tCweBnu6omfgLG1kL6JHM0n1wIE9YQyJo_OZuQMp6FS8NX5XRCCv0YsgCB6oDyvHyPBkxBG8I3e0xQ3MGhtLTkoq0a2lreMZM6DbVjqW1DkBb-LC7s81bqe8LMWM186HP_fvtXOoUcsn4s414Iaw3pCMgNr'
    ],
    category: 'Outerwear',
    tag: 'Bestseller',
    description: 'A masterclass in effortless elegance. This piece features a structured silhouette designed to transition seamlessly from day to night. Expertly crafted from a luxurious blend of premium materials.',
    colors: [
      { name: 'Taupe Mist', hex: '#D9D1C7' },
      { name: 'Midnight', hex: '#1C1B1B' },
      { name: 'Ivory', hex: '#ECE1D5' }
    ]
  },
  {
    id: '2',
    name: 'Sienna Linen Column Dress',
    brand: 'VESSA Atelier',
    price: 345,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQANOZldcBTqb0Fjs6tQ7tH5g0tInBvomWQBkAW4wXZJ9uHNSXzk6mwMMntTDuekV8DpgLPYnMskrNq0WCRR84YACjwHqhrkYONS9yRBBtSBChAgTquwJn4xCtzfC8o_DMxhnc3DVkQ5CcQHx4sTzUNoTqVpCCDvaGFXdOOWTTJTdbb3h_w04Vv2QOWvpJS8fousdyxeXnoNn3oahO4aLXaN9C_d0B4xS6rpxhsSkdvqFuO1Z2sZ75VdcxjMNuoXCGt0l9fDXDZyJ7',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAQANOZldcBTqb0Fjs6tQ7tH5g0tInBvomWQBkAW4wXZJ9uHNSXzk6mwMMntTDuekV8DpgLPYnMskrNq0WCRR84YACjwHqhrkYONS9yRBBtSBChAgTquwJn4xCtzfC8o_DMxhnc3DVkQ5CcQHx4sTzUNoTqVpCCDvaGFXdOOWTTJTdbb3h_w04Vv2QOWvpJS8fousdyxeXnoNn3oahO4aLXaN9C_d0B4xS6rpxhsSkdvqFuO1Z2sZ75VdcxjMNuoXCGt0l9fDXDZyJ7'
    ],
    category: 'Dresses',
    description: 'Elevate your summer wardrobe with this minimalist column dress. Cut from pure European linen, it offers breathable comfort and a flattering, elongated silhouette.',
    colors: [
      { name: 'Sand', hex: '#E3D8CC' },
      { name: 'Sage', hex: '#A3B19B' }
    ]
  },
  {
    id: '3',
    name: 'The Essential Silk Blazer',
    brand: 'VESSA Basics',
    price: 495,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAh9xo7PPYpY5R-5mf0zQzLXG1Gyj9KNYf4FERdw0LHBphYEih-KmnMXdPdqjC1jLS3TYJK_SoOK5kuCSMB4P7WpkHiHYlc-0kFdcpb8mIALQKFcjOgmMe45ZB8WU7Knp-YQjFHtPIDsXMkpJ2IfBedG7pQq8CUUNzdYuvC_SBTI8O5oYmRJekOme9NEY-gdWAL3nkJJfWiY0Non9LRZpU8oJmHXJS9PJEn8W8cVmhfBrqzaelt4WUGh0KzmddD4YOOeho7a7-F8tzR',
    category: 'Outerwear',
    description: 'Impeccable tailoring meets sumptuous washed silk. A slightly oversized fit allows for modern layering while retaining sharp architectural lines.',
    colors: [
      { name: 'Onyx', hex: '#000000' }
    ]
  },
  {
    id: '4',
    name: 'Breezy Linen Co-ord Set',
    brand: 'VESSA Atelier',
    price: 280,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJqg1gEfz_PMPJKRG728xaBjdrqhKIOjGbUDeh0PtxVzDOTEErtlRXgmefai8ZANbv58JxVWOINpq--Tr48E7dqAeK0VZc14Hf2CMgRM_2XXiRivYvuTUWBEmEVev-jiZCzsVJPdB1xSQxD3-4dywvYWRzJjixB426J2ZZP5biNJb6AP6-EnO-bayqPBESGRDu9KRCGHfFc8K10MkjwequhjIV-Jmna-wwVBMw8esQVd2rxT4fgxCAB2YBg8nXHBchEkoHQ-xfIija',
    category: 'Tops',
    tag: 'New Season',
    description: 'The ultimate vacation uniform. This matching top and wide-leg trouser set is spun from airy linen designed to keep you cool under the sun.',
    colors: [
      { name: 'Terracotta', hex: '#C27A62' },
      { name: 'Cream', hex: '#FDFBF7' }
    ]
  },
  {
    id: '5',
    name: 'Cashmere Essential Knit',
    brand: 'VESSA Basics',
    price: 320,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyFrSol1EESk1ESg4s82lG6wNQ1obKx7w5viPk_zGEbhczeJ8LCbFtNFp1TFrOh0KYMwh0vNU4M-zCMPnON6TwZMG-dBk3L7IW4-bGztvXpXBuKxjiavevU1hw49-7hwZhtCsdwVFtJEWc4GoHQnSwavOh7188EX_Yb_CpbiKnlQ6WMotPIVNq_pM2imp3_e1fGy3-ETzf26kHCYw3YRxvV7N-0S2JBW00Hg4I--ZDmiGVagkNAXNBbySNx26P3Sm4jbhDKwMmBgxc',
    category: 'Tops',
    tag: 'New',
    description: 'Feather-light cashmere for transitional weather. Featuring a subtle rib trim and a relaxed neckline for effortless sophistication.',
    colors: [
      { name: 'Oatmeal', hex: '#D7CEC5' },
      { name: 'Charcoal', hex: '#3A3F44' }
    ]
  },
  {
    id: '6',
    name: 'Structured Wide Trouser',
    brand: 'VESSA Basics',
    price: 285,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcMCn19NN9bAd3W-2tE3NXIlo9kyjBi7kUMAl3utDEcp8zjH0m6cZfqMGw_Cf3guJQjQBP6aRq1pCYpb3ut40UK_Gf17GKQVOZh0Puep4K8WPxUOlX6E6UMbi0wzsbdwerrQetJzfrKyiA3aqqZbNSIJP5DHdBUmj4Sl9W3AqxpV1LR1Hvf1eTLIdYB0cirSO-Rs_kEL62117Cj3HvUrsT89gS9oo39OMAiJ5J-xdzt6Y1iGAeMtft6Ly0w0WA6eLkTQZhK6T2fvQA',
    category: 'Trousers',
    description: 'A masterpiece in draping. These high-waisted trousers are cut wide through the leg for dramatic movement, finished with precise front pleats.',
    colors: [
      { name: 'Midnight', hex: '#1C1B1B' }
    ]
  },
  {
    id: '7',
    name: 'Arch Leather Slide',
    brand: 'VESSA Accessories',
    price: 195,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxBAUCh61TPDeqOruPM9y5YBn6tdO1kMenw7kBGqykA-VGUKnih1C-CQgmkwMKXclNW91BzV_m_31rVCBM0cyPO_ni6U_LK8XFRQoEdnrCG_2jQbGlabVd2vV4qnKUWxRIQQkwMLDfxXT9QTZfiUgAEQEh12D21wKDSyG8K6sCOju-zXBD3Wf8mwudxiH_533DybYBqivH4gGsNidgiAT3GoUeUzXw3rxUh-XGWeKrPfNwIcCVLUfCZegPvLb8Pfi5hEmgvTpMaKcg',
    category: 'Accessories',
    tag: 'Limited',
    description: 'Handcrafted in Italy using buttery soft Nappa leather. The architectural arch strap provides both comfort and a distinct modernist aesthetic.',
    colors: [
      { name: 'Tan', hex: '#C2895A' },
      { name: 'Black', hex: '#000000' }
    ]
  },
  {
    id: '8',
    name: 'Poplin Oversize Shirt',
    brand: 'VESSA Basics',
    price: 145,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPpJH-7K77Ul9Ot2XkVQhmAX7X0AqUCafm-OUtLGj5AtQgIfSwyRbn3vO8cshfONgybAsdUZWj4l-aFa_qwY88KZrXzSMpEdD5klPAEiZ3Fpza4f98UqHKpR86nSTpVrzjZJXrO86hhpQnwyNgOWOXyt3HfKSfEkQadq8tnbiu82aN7Z1kmWuLcrIsdM1Wf4obFuN1ZGqpjx-myCW8b7PZNEc7CPzCzbLwJJRhUo_DBf_IlDh3vUjk_f6OwrFCv8lkloK_19nTRiRX',
    category: 'Tops',
    description: 'Crisp cotton poplin tailored for an exaggerated, boyfriend fit. Drop shoulders and an extended hem make this a versatile foundational piece.',
    colors: [
      { name: 'Crisp White', hex: '#FFFFFF' },
      { name: 'Sky Blue', hex: '#A9C1D9' }
    ]
  },
  {
    id: '9',
    name: 'A-Line Maxi Skirt',
    brand: 'VESSA Atelier',
    price: 210,
    image: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?q=80&w=1000',
    category: 'Dresses',
    tag: 'New',
    description: 'A sweeping, elegant maxi skirt that moves beautifully. Crafted with lightweight material designed for long summer evenings.',
    colors: [
      { name: 'Dusk', hex: '#5E5266' }
    ]
  },
  {
    id: '10',
    name: 'Woven Box Tote',
    brand: 'VESSA Accessories',
    price: 320,
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1000',
    category: 'Accessories',
    description: 'A structured summer tote bag handwoven from natural raffia. Accented with smooth calfskin leather trim and subtle gold-tone hardware.',
    colors: [
      { name: 'Natural', hex: '#D2B48C' }
    ]
  },
  {
    id: '11',
    name: 'Ribbed Knit Midi',
    brand: 'VESSA Basics',
    price: 185,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000',
    category: 'Dresses',
    description: 'A body-skimming ribbed knit dress that flatters without clinging. Perfect for layering under oversized blazers or wearing solo.',
    colors: [
      { name: 'Sand', hex: '#C2B2A3' },
      { name: 'Black', hex: '#000000' }
    ]
  },
  {
    id: '12',
    name: 'Asymmetric Draped Top',
    brand: 'VESSA Atelier',
    price: 195,
    image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=1000',
    category: 'Tops',
    description: 'Avant-garde draping meets everyday wearability. This asymmetric top features a delicate single-shoulder design cut from fluid silk crepe.',
    colors: [
      { name: 'Crimson', hex: '#7A1C1F' },
      { name: 'Cream', hex: '#FDFBF7' }
    ]
  },
  {
    id: '13',
    name: 'Classic Leather Loafer',
    brand: 'VESSA Accessories',
    price: 310,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiW9K4g2oco5YqAsymR4EASvnFst3ZvQaROB4HYtC-mJe59vTGE__07Pg0h2GIeRrGesXafgBK1IZzv7O-VEFAWpvF8NUi-wJSeminyNGn0s4ky_pttmJOCLTaj5Wa2EEyI03JP-oaCO_qwRqd7ai28Z_480Z5LwC1iP-tD8MN1FEv7PtTcsgFq63IYX3XgOqcDngayF5KmEzPWhnyFSJH2cyKJIzXCzWgcVcfFWOcPNXQE17yQ451Exctf-kwozhIgtxy58sFktLT',
    category: 'Accessories',
    tag: 'Bestseller',
    description: 'Our iconic leather loafer, featuring a slightly elongated toe and a low stacked heel. Hand-stitched for unparalleled durability and comfort.',
    colors: [
      { name: 'Black', hex: '#000000' },
      { name: 'Mahogany', hex: '#4A2511' }
    ]
  },
  {
    id: '14',
    name: 'Minimalist Saddle Bag',
    brand: 'VESSA Accessories',
    price: 450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR-vLoGTKIBDuv-EaIY60DjI28-1mLip8St23oyt0EWWKZaRs4x_znVOWWaqhNhjFCoJRPp2lH7e6nVGzpiMFoQSI1gpmnYbjOr93b2obfl0H7V9LV2nHYclSTe7mzdh4V3_pzloufRfgvz0-NNU86xGO-OIt_ST15AT_n368A7N0wOAXVQb-7ogrgfO5Qk84SDAptDHxuSTvf9IVHJdIAKIr2ZF2pvhOzn4-rztFWgV4ponCwNhmns3pl1i_0G2e5NHQjgAQVm61X',
    category: 'Accessories',
    description: 'Clean lines and smooth box calfskin define this everyday companion. Featuring an adjustable shoulder strap and a discrete magnetic closure.',
    colors: [
      { name: 'Camel', hex: '#A87C51' }
    ]
  },
  {
    id: '15',
    name: 'Hammered Gold Hoops',
    brand: 'VESSA Accessories',
    price: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBty3J8OhdrU_Op-qoqZUAbOkYpdrCb33D2A_VUWFOXE27s25g0tfxmNTNAAVg2GxJV3vj3G6FR9TeXdhgEQefPTtYrjAnnTTA_yzxf7mehK4Av_rL4gIIxU2qrJnUun9kuAhTJVpOrUuuE1-52u-ZCTVI_rTvEHf8OKDa57HX7P0X70sao9S6-LrrUZrzsqeDXjsdQEuYw1kThW4ZY5VpPVZl3g1SbZ66dAingYEX__hiIpH6fXIJdTPJs4D39heZnuwCTPdgliaiJ',
    category: 'Accessories',
    description: 'Lightweight, everyday hoops featuring a textured hammered finish that catches the light beautifully. 14k gold vermeil.',
    colors: [
      { name: 'Gold', hex: '#D4AF37' }
    ]
  },
  {
    id: '16',
    name: 'Belted Trench Coat',
    brand: 'VESSA Atelier',
    price: 420,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000',
    category: 'Outerwear',
    tag: 'Classic',
    description: 'A modern reimagining of the classic trench. Features a relaxed drop shoulder, storm flap, and a wide belt for a cinched waist.',
    colors: [
      { name: 'Stone', hex: '#D1CBBF' },
      { name: 'Navy', hex: '#1C2841' }
    ]
  }
];

export const styleWithItems = products.filter(p => ['13', '14', '15', '6'].includes(p.id));
