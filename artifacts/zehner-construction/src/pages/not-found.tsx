import { Link } from 'wouter';
export default function NotFound() {
  return <section className="phead" style={{ minHeight: '80dvh' }}><div className="wrap"><p className="eyebrow">404</p><h1>Page not found.</h1><Link href="/" className="btn btn-cu">Back to home</Link></div></section>;
}
