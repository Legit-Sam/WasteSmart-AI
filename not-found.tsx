import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-wastesmart-primary mb-4">404</h1>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h2>
          <p className="text-gray-600 leading-relaxed">
            Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>
        
        <div className="space-y-4">
          <Button asChild className="w-full bg-wastesmart-primary hover:bg-wastesmart-secondary" size="lg">
            <Link href="/">
              <Home className="mr-2 w-5 h-5" />
              Go to Homepage
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="w-full" size="lg">
            <Link href="#analyze">
              <Search className="mr-2 w-5 h-5" />
              Start Analysis
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
