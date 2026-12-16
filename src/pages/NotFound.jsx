import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <Container className="flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
        <p className="font-mono text-sm text-electric-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">This page isn&apos;t in the knowledge base.</h1>
        <p className="mt-4 max-w-md text-fg-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/projects" variant="secondary">View projects</Button>
        </div>
      </Container>
    </>
  )
}
