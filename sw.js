const CACHE = "reflexion-phone-page-5d58b5b2461a5e7d"
const FILES = [["./assets/AccountSheet-BE2FiR3J.js","sha256-32mW78F7hQ4eNOOBOVicE89pUkt1Stn7rljztm+aADI="],["./assets/Activity-CwkICycP.js","sha256-8XtYUm8s1GATe5fgNvtMqyj0r6AH0KLVsUooOqZXINs="],["./assets/Ahead-DfmLW8kM.js","sha256-ExOKEm/CU4yeoTE78PF9ON/em9AsxREpw1umlvycbTI="],["./assets/Bars-DTynicsj.js","sha256-SEApvQUT6fCfKfTfpc33DRV1ygeMiijVXzra30NOydg="],["./assets/BeadLine-YnPGNnUa.js","sha256-s9sVNoUj4nwIevkh0FxvtlcBGp1j0qblhdQm/8uNBmM="],["./assets/Cards-CQQjzwmL.js","sha256-hfkGsMXTMt/XomhZxFULbc1J4Xobn3obN6igcp9oNqo="],["./assets/ChartInside-BtU82QhT.css","sha256-oZ5fSGwBiSKIMTNg5t4IUwlFVu/q+xUTiGL02B3K1TA="],["./assets/ChartInside-DIUj6F5f.js","sha256-jxZ/LkaQqbBsmPAeljMpJ3OJx+nwoQWw2br/PnPXMvg="],["./assets/Choices-ClOXgOaz.js","sha256-SqNy1v505t4JeSYI8mWqvyLCwYiRS0CUkglHt1a1LP4="],["./assets/Claude-Bh4xdVHC.js","sha256-iGSee9g6nXJiLtsWDUkOd7HUZMKg6WQ1YN8QQjcNRMo="],["./assets/Company-BnATCCLN.js","sha256-YTH0cZm/sZs2rNZhyvcprTW05j6umzz0Aob4QlEINLs="],["./assets/Dates-Dv5TTYOS.js","sha256-FEVLuvFmXRpTvwRW7FUIPdInxw9FQOxuFyncgQmYCJA="],["./assets/Day-ClKKM_1H.js","sha256-JIesdae4QrlO920D2dPpZcxDbVDLNtpZwU5+qS78eao="],["./assets/Day-Cq5hZFyn.css","sha256-qYlWLZUl2aCErwuJGQ7oCsf8safi6RCseBbZW2g8aJo="],["./assets/Desk-Dr2K9DKE.js","sha256-yoaqUSeiisnziOaZL4dRM4oRTqq+0zqrHRBJZkWVoTo="],["./assets/Facts-DAjUvmFV.js","sha256-T3QT4xC6tevT8quhpAudj1XEFkZQ/aXmN+aezByx8KU="],["./assets/Figures-BmQ21Yhn.js","sha256-2R5MX1kQG/hhrCDFxWPZPN29zTv2HEESkZxbDk+wmFM="],["./assets/Fold-DPRyqh5a.js","sha256-eISLIvtAHJyJuW0NZBI90W2rEQOAXE21Sc/8xagFT6Q="],["./assets/Fund-Db0Q5YfU.js","sha256-rZQvOL1IJ+4igg8Yp0HP+GkwP4koed/yeUQEsEEC4is="],["./assets/Fundamentals-UkgmiRkw.js","sha256-U/NeIqheQSQkdoZNCKnkE1Cx5IAIwa+mIbMIoxmTi+8="],["./assets/Graded-DY3OQdfF.js","sha256-9M2pdQaCuAkRaNOIQLWh2DzYEWt+WjoXytBAiF5RkLc="],["./assets/Guide-zKmCIHW3.js","sha256-MCzn5AZfu53X+mYusqMQS+mymlPdd7WRjoEo/cQVpkg="],["./assets/Head-DtePUttQ.js","sha256-pcp6J0PXw0/XuMkZ7YoWRmpsF9UjvTNrNsApNtsg/7g="],["./assets/Indicators-Df6qWKlU.js","sha256-NAdf9NlG9grrWBC1fioYhnXFLji8QaJOuS6rqB2uI6k="],["./assets/Lines-DNaN8vhF.js","sha256-HFPzOd/YlvWvHV5LDPf18N2bGaEWmj0YLj9y/dxylao="],["./assets/Link-Br6zrhjK.js","sha256-BSrkln/ZLOcAf6+ROn7fu7Xs3pnNMhkx0puQ6S4ifO8="],["./assets/Lists-CD9odvYu.js","sha256-z0crmzcJe0DHYBsfltEcPAj4DaglPv8b68BRsahs6Us="],["./assets/Lists-bejqjmtW.css","sha256-Xg9kf+gIBhMhcfpaWXpXeLvnj+7n07GFTanu3dPU+k0="],["./assets/Marked-DD88ua_r.js","sha256-Bz6z8jkNDmkE+N7otxl2jkIVRCMQ/ODO7yQlksnblio="],["./assets/Marks-rcZxcHp6.js","sha256-iCGY0BLpyrqyDZNyARqXs40xP08p/hcDakUvtPtiSxo="],["./assets/Meaning-uk1yWe_W.js","sha256-Xsv7lZffnKgxEcucr4PkREg/KAa8+t6yUKhjNi2sAEY="],["./assets/Money-DQqCyXBt.js","sha256-SYFD72G+jaxeFRG4gAtex0U4cUmllj/d9CulquWqb+Q="],["./assets/More-BRK0vvpb.js","sha256-1w08cqTG76eyybKqWB2WnOGWz6IRjcRSEKdeEixTObY="],["./assets/OpenLink-B3jDodAL.js","sha256-n9MiROhhtiYfN0yko14Cfj9STZQA/syheCGeglFeErY="],["./assets/Opens-CzKzwF3S.js","sha256-Dl3fIxq53WF4D8X/nwYB4EW1BPkn3KPIka0z+E4Acs8="],["./assets/Plot-C-gHcwCZ.js","sha256-mDtQlL0Am0f8N/AJ6cMgUQsB7u7JL1+N0d0jBPxpsZQ="],["./assets/Press-Bpfe_Lw7.js","sha256-7wRUotygsO57fhOmCMw3zwbdXkIC0STt4GY2QjneKeI="],["./assets/Ranges-WgQl5QjL.js","sha256-NTworATeoLCS0cwEYSmrLpF1WkjQiMDBl+tCXwAq2ic="],["./assets/Reads-83HE4Lld.js","sha256-godb57YNNkSe9kd4vFxYOaC3O/8B0OcD8e/xKW8mkXg="],["./assets/Release-TxSL73Fs.css","sha256-QbJQ6BDV3IKB9CM7TTVoHUvRgeAMB3a1i2jbXLE0vO4="],["./assets/Release-UxbWdy1F.js","sha256-kUznnWLcEJWXAF6UIF4Kb6+cKtchCVR5c73W571Bm1Y="],["./assets/Report-Bcfp1k_j.js","sha256-tJcu5lBSiu6NrCAvzQKqmDNu9P37Y7HTIjUSnch85eM="],["./assets/Reports-_K7M8LQ_.js","sha256-GPe7bV0uSIfyDRTL4lJOCJ8GOVdtlZ1fx6LSFC4u2uk="],["./assets/Rolls-Cxky7QjC.js","sha256-lImzFAqA2A669q71jIBNpTSnS79+lBIyJbZCCVo9OuU="],["./assets/RoundButton-D0gypQ6J.js","sha256-l9DmXKZ0VphiUeC2s9gKCGbjFKEvMxun1e4tTDlVxqY="],["./assets/Rows-BRvT-2ct.js","sha256-H/46qijKRxs1T56B9zqN02UI6Ga/yZX7afqQkGPWgKw="],["./assets/Rumors-BbjqbK0-.js","sha256-XlOKm17zLK5Xk+VBLDcBFFuQ6rpt6Gp1G0nmyKSEtcU="],["./assets/SaleCard-DfyzQYdu.js","sha256-JqrfBhSxiGeASTXNUi6pMQomiGm7UhvFUfySSnINjGo="],["./assets/SettingsRows-Doa9Inzv.js","sha256-TLz0HKf9KiZHIOov9ID5xgvxTchA4hd26T512hJZ/tw="],["./assets/Shares-DYs2DB4d.js","sha256-b1nkiyhRIytMxox0qO/cMVqjKgKLWJ8y3514Gbz69aI="],["./assets/Sheet-EVXEFRG7.js","sha256-Gu/8xUJbaGauacGTfgWGtKhT261qe7IpU2KENuCUW8U="],["./assets/Sides-BT8GYiy0.js","sha256-RxwgvDyD7KjemJBmrc2keTRdiRzvzNrliVtfTyMUflw="],["./assets/Sides-CEfIeiHe.css","sha256-CSl0N6/p0uxUvTpBlrfrsk4ku9n86ussiuk3fMnKYdk="],["./assets/Signal-CQZ54Vqp.js","sha256-GhvrUDMglawmcFvaiKEEvNkYoBSlJbhHABZ2uqA5/TI="],["./assets/Soon-BH7762vd.js","sha256-Xc9HMyio6/PA5MjevWTjulUNUwCnDagwKs732AwJQu0="],["./assets/Story-Duua8l6W.js","sha256-68k39ZibqBEJ++fkRvIBCINTcdJw79Vl5P8KbM9JjZY="],["./assets/Ticket-B1c67d3i.js","sha256-4g3qrkrQckcNhHQ2nPRjO/QmhqsboQm8TrBBooXOdHU="],["./assets/TicketPage-CKxK6wxZ.js","sha256-eSZ6rUnGMah3fgZSWSHEzGOzORInN6DSwHr8xGwidbg="],["./assets/Told-B-qB1VAS.js","sha256-xpKSHEt8msnhgyg9MXk0nsXt9/1PyXB9WQynOkRHh3Q="],["./assets/Trades-xDE90wej.js","sha256-wk1L8BkywgYA06VWqD76GKl+SN1RjehlPoS/zFsbnBQ="],["./assets/Waits-BxJq-Ra6.js","sha256-3fAEzBfwAKQQxxAmVPiPaY8QUKI8wswwJou1XsXXLfY="],["./assets/Warning-B7NBzM7y.js","sha256-wO4hzWfjwl8UoNUNbShHdHiPtEXOVZl08v2cU2CXJqo="],["./assets/Why-BgrTMKBU.js","sha256-b2dtGvCYIfeAKst759PyIGYtX/AsG6BQAgdvR9evrOI="],["./assets/WordSheet-Cdj4CbBk.js","sha256-rTiuqtUO5myZBXyeHnXt2ak5YKeKBuK3k4EgHZ8e/Xs="],["./assets/account--stOhgbZ.js","sha256-fSSkuddHjb/I/Z91NnaJgD+yH5hZdu9eVidygglLgwY="],["./assets/address-B0eoSaCu.js","sha256-nEG3LOPgHHjX8CFN3Kt9+ZudOET+WGIya7mtzB4JSRs="],["./assets/around-BjF4iD8L.js","sha256-erpwz/KHunfKixVJFkhy7Kr0h25vQ6oAut9dnm/0Ok8="],["./assets/before-ZI05u0Bz.js","sha256-1hhYpFtxr7wHJR++3DtGQhAEtDqotsmjVzG/KnHS/yI="],["./assets/clipboard-Cgih7MFI.js","sha256-VmmdkGsqkXaq7y12wxnnVCkhmy3e4lbmWBBJXXyqMV8="],["./assets/clock-Cvul633B.js","sha256-eVjv4qx3lghaeRPPV8txv8JRrHeg0qiIT/QVPuahCKY="],["./assets/doors-BhjDw-LC.js","sha256-O1MF53Mz1pelARddQAbmonQJx0RBwdMNO/i/nGW+Wwg="],["./assets/facts-Vdkf83Uf.js","sha256-5SqjWs+TMQ22rp+YwoLAtwm9gfu0IgCko96iIqiODPk="],["./assets/figures-DUGQXlj6.css","sha256-7G9rfGBFD+4x0QOddwL2ZR4UHnKXsZzGRVT9Si+rOcw="],["./assets/format-CEXGhij4.js","sha256-JfWeTE5760bcElXs3R5IoBR/CqbLCaAf0WjNho3SHxg="],["./assets/glide-DLujwpea.js","sha256-vU94eiUdfdN3JoWbOiklYpE+o8HyTnwdt/3DOA/1NJE="],["./assets/icons-CsLSER0u.js","sha256-vQLgOxqXpiSd1Nc2fMbNHqd8vdlzuF5b4vKc2xPEGag="],["./assets/icons-I5ENkStp.js","sha256-1UATK5oB5Nv6M9QnL1613Yf0JP7B7c1jfdTbtNgvukI="],["./assets/index-AYl3liKg.css","sha256-AQ8ywON7o0dJ0e7ztuqJ9LoiSTNs9+ISHZSx5MIm8nA="],["./assets/index-BepRWQOM.js","sha256-s85TYNKCAZZRh8qBaFHeHZ4z2dJvepsdK4PZUQbzkKA="],["./assets/index-DA7dGJRi.js","sha256-HBnZYxzK+3ZvQZP+znhnfjdIYYLNPTCIjrA68SLaLo0="],["./assets/index-TdoZu15G.js","sha256-ka1JhQbIxqpEj6Ulotomi57EvCCfg/kJifdpPW6kmdE="],["./assets/looked-ajbf9nsQ.js","sha256-j2u7JBYjZ02e3N8hrnyb52WX0vxcl5y5h4UgQ4LqBjM="],["./assets/newsItems-CdmG-UQP.js","sha256-2PrW1LwNFKj9b0KZSCVc4QGsamiTFa+flxsTew5me6k="],["./assets/ofTheCompany-Cdpmfods.js","sha256-8YAEui/mtkqg3OZMhqU7Jzy9rY/vqTFS8vvgoeSVwdE="],["./assets/portfolio-BA1Rum5F.css","sha256-EFHfbTknXW/25UlnSiG3zqkcKnaX03nOGkaQdVCedBA="],["./assets/preload-helper-D8_b-Rn0.js","sha256-SqobkBZwhzyAlRewFW/spXAoqeLQ9b4G6YxovsV1TNM="],["./assets/readCode-BmeAPhcE.js","sha256-X/9xh5HF8aypWjffdRYs1mIbkhPs9mxVFWf0pWrP8mw="],["./assets/says-Bh9p2p8X.js","sha256-7Vbmyf6b4nY+4j/6wN7Z5pj2AsMROGXnF3VIYo3r1GI="],["./assets/speech-CjJx6UnT.js","sha256-/wQPh7stzFr09ecoswQ+Jhbrk4x8Nbps1zqOo4+DD0Y="],["./assets/tickets-D2cjUREq.js","sha256-KT5wwi4P2zNCa+VbTibCbgsuxvze4sduG3D1lbWYMfo="],["./assets/tied-BunrFJgZ.js","sha256-6wYBYkiqlDkpcYYeXm0pJ8obCCooixBTgo+cYBvvOIw="],["./assets/tone-DO9sf8Iw.js","sha256-Q75Clsrj1+f6qkjChJeaVYqbDoQXgKXVuE67Xc7asoM="],["./assets/useBox-DwpypS8K.js","sha256-RUbBG5OgHGdMYYPdNUHgC204x3pHAw+yF85ucoLayO8="],["./assets/useClock-Bxpm2DG-.js","sha256-df6okz4vSp65wiIxVi8/3wumUrZr5VQbwWxkuaBJazk="],["./assets/whose-BKzoqHiO.js","sha256-W1Qowlh5bslKve/8ITD9L7IDu4aFj8nH1TWxQH3okNs="],["./assets/words-DcpnlO3X.js","sha256-eAXoswnDHDk1zqySGCKMZ/WH/PD0fCgcXvgxoqIlCOA="],["./first-frame.js","sha256-4AX1xZJXcGFpo+89O5+xczqsMuqijR0Tz/ksnXJFprs="],["./icon-1024.png","sha256-vpbsvLxRtYaEvtpqr/7VP/qbkOPVCOmgnEXfMsSUPZk="],["./icon-180.png","sha256-B2s0DVuuvQF3lPTRacEcHEqwvB3F6J0lwMTkgz+Uz+U="],["./icon-512.png","sha256-c8YMqkRs88NWAMhcUwU3/PkVERCrypr87HUr/CBbL2c="],["./","sha256-IIA7sf1rcJ27kQVVPX691zRyENEKlCFqCZcTM4ge5BM="],["./manifest.webmanifest","sha256-dYvWSwJonM9tcJg+mG4/JWInt+0ZBRY9Kkr3GCQ6JUw="],["./report.html","sha256-A2hJw/Lm4zv7HNEwfrusD/rvvCfUZ38tUSRqW4WScWE="]]
// The phone page's worker. The build puts CACHE and FILES before it (app/vite.phone.config.ts) and writes both as
// sw.js. It answers for the page's own files only: what Google sends never passes through it, nor is kept by it.
/* global CACHE, FILES */
const PAGE = new URL('./', self.location.href).href
const FRAME = new URL('report.html', PAGE).href

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((kept) =>
        // All or none: a file that is not the one the build hashed is refused, and this whole newer page with it.
        kept.addAll(
          FILES.map(
            ([file, integrity]) => new Request(new URL(file, PAGE), { cache: 'reload', integrity }),
          ),
        ),
      )
      .catch(async (refused) => {
        await caches.delete(CACHE)
        throw refused
      }),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith('reflexion-phone-page') && name !== CACHE)
            .map((name) => caches.delete(name)),
        ),
      )
      // The first opening has it too: a page whose code comes with its first press opens with no signal.
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'take') self.skipWaiting()
  // Settings says which page this is.
  if (event.data === 'which') event.ports[0]?.postMessage(CACHE)
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(PAGE)) return
  // A report's closed frame asks for its own file, not for the page.
  const own = request.mode !== 'navigate' || request.url === FRAME
  const asked = own ? request.url : PAGE
  event.respondWith(
    caches
      .open(CACHE)
      .then((kept) => kept.match(asked))
      .then((file) => file ?? fetch(request)),
  )
})

// The iPhone shows an alert and opens what it names by itself; this answers the press only where it does not.
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const to = event.notification.navigate
  if (typeof to !== 'string' || !to.startsWith(PAGE)) return
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(async ([page]) => {
      if (page === undefined) return self.clients.openWindow(to)
      await page.focus()
      page.postMessage({ alert: new URL(to).hash })
    }),
  )
})
