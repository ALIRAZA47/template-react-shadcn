import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes.const'
import NotFoundIllustration from '@/assets/illustrations/not-found-illus.svg'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background">
      <div className="w-full max-w-lg mx-auto text-center space-y-8">
        <div className="w-full max-w-md mx-auto">
          <img 
            src={NotFoundIllustration} 
            alt="404 Page not found" 
            className="w-full h-auto drop-shadow-lg"
          />
        </div>
        
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-foreground">
            Page Not Found
          </h1>
          <p className="text-base text-muted-foreground max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 max-w-xs mx-auto">
          <Button
            onClick={() => navigate(ROUTES.DASHBOARD)}
            className="flex-1"
            size="lg"
          >
            Go to Dashboard
          </Button>
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex-1"
            size="lg"
          >
            Go Back
          </Button>
        </div>
      </div>
    </div>
  )
}

