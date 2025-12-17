import React, { useState, useEffect } from 'react'

// Sunzine — Single-file React component (TailwindCSS required globally)
// Default export a React component representing a production-ready single-page storefront

export default function SunzineStore() {
  // sample product data (in a real app this comes from a headless CMS or API)
  const sampleProducts = [
    { id: 1, title: 'Pearl Drop Earrings', price: 24.99, tags: ['earrings','pearl'], rating:4.6, image:'/images/pearl-earrings.avif', location:'IN', sku:'SZ-E001' },
    { id: 2, title: 'Gold-Plated Choker', price: 69.5, tags:['necklace','choker'], rating:4.8, image:'/images/gold-choker.avif', location:'IN', sku:'SZ-N002' },
    { id: 3, title: 'Oxidized Kundan Ring', price: 39.0, tags:['ring','oxidized'], rating:4.4, image:'/images/kundan-ring.avif', location:'IN', sku:'SZ-R003' },
    { id: 4, title: 'Statement Maang Tikka', price: 49.9, tags:['maang-tikka','bridal'], rating:4.7, image:'/images/maang-tikka.avif', location:'IN', sku:'SZ-H004' },
    { id: 5, title: 'Layered Chains Set', price: 29.99, tags:['necklace','layered'], rating:4.3, image:'/images/layered-chains.avif', location:'IN', sku:'SZ-N005' },
    // add more products or load from API
  ]

  const [products] = useState(sampleProducts)
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(200)
  const [pincode, setPincode] = useState('')
  const [pincodeValid, setPincodeValid] = useState(null) // null=unknown, true/false
  const [cart, setCart] = useState([])
  const [sortBy, setSortBy] = useState('relevance')
  const [selectedTags, setSelectedTags] = useState([])
  const [page, setPage] = useState(1)
  const perPage = 8

  useEffect(()=>{
    // persist cart in localStorage for returning visitors
    const saved = localStorage.getItem('sunzine_cart')
    if(saved) setCart(JSON.parse(saved))
  }, [])
  useEffect(()=> localStorage.setItem('sunzine_cart', JSON.stringify(cart)), [cart])

  function addToCart(product){
    setCart(prev => {
      const found = prev.find(p=>p.id===product.id)
      if(found) return prev.map(p=>p.id===product.id?{...p, qty:p.qty+1}:p)
      return [...prev, {...product, qty:1}]
    })
  }
  function removeFromCart(id){ setCart(prev=>prev.filter(p=>p.id!==id)) }
  function updateQty(id, qty){ setCart(prev=>prev.map(p=>p.id===id?{...p, qty}:p)) }

  // simple pincode check (mock). Replace with real courier API server-side
  function checkPincode(pin){
    setPincode(pin)
    if(!/^[0-9]{5,6}$/.test(pin)) { setPincodeValid(false); return }
    // mock: deliverable if ends with even digit
    const deliverable = parseInt(pin[pin.length-1]) % 2 === 0
    setPincodeValid(deliverable)
  }

  // filtering pipeline
  const filtered = products
    .filter(p=> p.title.toLowerCase().includes(query.toLowerCase()) || p.tags.join(' ').includes(query.toLowerCase()))
    .filter(p=> p.price >= minPrice && p.price <= maxPrice)
    .filter(p=> selectedTags.length ? selectedTags.every(t=>p.tags.includes(t)) : true)

  const sorted = [...filtered].sort((a,b)=>{
    if(sortBy==='price-asc') return a.price-b.price
    if(sortBy==='price-desc') return b.price-a.price
    if(sortBy==='rating') return b.rating-a.rating
    return a.id-b.id
  })

  const pages = Math.max(1, Math.ceil(sorted.length / perPage))
  const paginated = sorted.slice((page-1)*perPage, page*perPage)

  // UI
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-yellow-300 rounded-full flex items-center justify-center font-bold text-white">SZ</div>
            <div>
              <h1 className="text-xl font-bold">Sunzine</h1>
              <p className="text-sm text-gray-500">Handcrafted artificial jewellery — worldwide</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, e.g. 'pearl'" className="border rounded px-3 py-2 w-72" />
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-3 py-2 rounded bg-pink-600 text-white" onClick={()=>window.scrollTo({top:600, behavior:'smooth'})}>Shop</button>
              <div className="relative">
                <button className="px-3 py-2 rounded border" onClick={()=>{ const el=document.getElementById('cart-panel'); if(el) el.classList.toggle('hidden')}}>Cart ({cart.reduce((s,p)=>s+p.qty,0)})</button>
                <div id="cart-panel" className="hidden absolute right-0 mt-2 w-80 bg-white shadow p-3 rounded">
                  <h3 className="font-semibold">Cart</h3>
                  <div className="max-h-48 overflow-auto my-2">
                    {cart.length===0 ? <p className="text-sm text-gray-500">Cart is empty</p> : cart.map(item=> (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b">
                        <div>
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-gray-500">{item.qty} × ${item.price.toFixed(2)}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="number" className="w-16 border rounded px-2" value={item.qty} onChange={e=>updateQty(item.id, Math.max(1,parseInt(e.target.value)||1))} />
                          <button className="text-red-500" onClick={()=>removeFromCart(item.id)}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2">
                    <div className="font-semibold">Total: ${cart.reduce((s,p)=>s+p.qty*p.price,0).toFixed(2)}</div>
                    <button className="mt-2 w-full bg-green-600 text-white px-3 py-2 rounded">Checkout (Demo)</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Filters</h3>
          <div className="mb-4">
            <label className="block text-sm">Price Range (${minPrice} - ${maxPrice})</label>
            <div className="flex items-center gap-2 mt-2">
              <input type="number" value={minPrice} onChange={e=>setMinPrice(Number(e.target.value)||0)} className="w-20 border rounded px-2" />
              <span className="text-gray-400">to</span>
              <input type="number" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value)||200)} className="w-20 border rounded px-2" />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm">Tags</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {['earrings','necklace','ring','bridal','pearl','oxidized'].map(tag=> (
                <button key={tag} onClick={()=> setSelectedTags(prev=> prev.includes(tag)? prev.filter(t=>t!==tag) : [...prev,tag])} className={`px-2 py-1 border rounded text-sm ${selectedTags.includes(tag)?'bg-pink-100':'bg-white'}`}>{tag}</button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm">Pincode / ZIP</label>
            <div className="flex gap-2 mt-2">
              <input value={pincode} onChange={e=>setPincode(e.target.value)} placeholder="e.g. 560001" className="border rounded px-2 py-1 w-full" />
              <button onClick={()=>checkPincode(pincode)} className="px-3 py-1 border rounded">Check</button>
            </div>
            {pincodeValid===null? null : pincodeValid ? <div className="text-sm text-green-600 mt-2">Deliverable to this pincode</div> : <div className="text-sm text-red-600 mt-2">Not deliverable</div> }
          </div>

          <div className="mb-4">
            <label className="block text-sm">Sort</label>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="w-full border rounded px-2 py-1 mt-2">
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <div>
            <h4 className="font-semibold">Quick Actions</h4>
            <button onClick={()=>{ setQuery(''); setSelectedTags([]); setMinPrice(0); setMaxPrice(200) }} className="mt-2 px-3 py-2 border rounded">Reset Filters</button>
          </div>
        </aside>

        <section className="md:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-600">Showing {sorted.length} results</div>
            <div className="flex gap-2 items-center">
              <label className="text-sm">View</label>
              <select className="border rounded px-2 py-1" onChange={e=>{ /* toggle grid/list - omitted for brevity */ }}>
                <option>Grid</option>
                <option>List</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map(p=> (
              <article key={p.id} className="bg-white rounded shadow p-4 flex flex-col">
                <div className="aspect-w-4 aspect-h-3 bg-gray-100 rounded overflow-hidden mb-3 flex items-center justify-center">
                  <img src={p.image} alt={p.title} className="object-cover h-full w-full" />
                </div>
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <div className="text-sm text-gray-500">SKU: {p.sku}</div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="font-bold text-xl">${p.price.toFixed(2)}</div>
                  <div className="text-yellow-500">★ {p.rating}</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={()=>addToCart(p)} className="flex-1 px-3 py-2 rounded bg-pink-600 text-white">Add to cart</button>
                  <button className="px-3 py-2 border rounded" onClick={()=> alert('Open product page - implement route')}>View</button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 border rounded">Prev</button>
            <span>Page {page} of {pages}</span>
            <button disabled={page===pages} onClick={()=>setPage(p=>Math.min(pages,p+1))} className="px-3 py-1 border rounded">Next</button>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between">
          <div>
            <h4 className="font-bold">Sunzine</h4>
            <p className="text-sm text-gray-500">© {new Date().getFullYear()} Sunzine — handcrafted artificial jewellery</p>
          </div>
          <div className="mt-4 md:mt-0 text-sm text-gray-500">
            <div>Contact: hello@sunzine.example</div>
            <div>Follow: Instagram • Pinterest • Facebook</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

/*
Deployment & Integration Notes (to keep alongside code):
- Use TailwindCSS in your build. This component assumes Tailwind is globally configured.
- Replace sampleProducts with a headless CMS (Sanity, Strapi, Contentful) or Shopify Storefront API for dynamic content.
- For payments, integrate Stripe Checkout or a hosted payment page; do NOT handle PCI in-browser on your own.
- Use Vercel or Netlify for fast global static hosting + serverless functions. For full control, use AWS Amplify or Render.
- Serve images as AVIF/WebP with responsive srcset and lazy-loading for performance.
- Add server-side product search / pincode courier API integration for accurate shipping checks.
- Add sitemap.xml, robots.txt and Open Graph meta tags for SEO and sharing.
- Add analytics (GA4, or privacy-friendly alternatives) and Sentry for monitoring.
- Internationalization: add currency conversion & localized shipping rules for worldwide selling.
*/
