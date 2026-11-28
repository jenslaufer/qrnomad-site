import editQrCode from './edit-qr-code-after-printing'
import qrCodeExpired from './qr-code-expired'
import qrCodeMenu from './qr-code-menu-restaurant'
import noExpiry from './qr-code-that-doesnt-expire'
import staticVsDynamic from './static-vs-dynamic-qr-code'

/** One blog article. `body` is Markdown; links to the generator use /#generator. */
export interface Post {
    slug: string
    title: string
    description: string
    date: string
    body: string
}

// Order = order on /blog/.
export const POSTS: Post[] = [staticVsDynamic, noExpiry, editQrCode, qrCodeExpired, qrCodeMenu]
