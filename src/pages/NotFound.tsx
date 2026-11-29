import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { Accent } from "@/components/Accent";

export default function NotFound() {
  return (
    <Layout>
      <div className="container-site py-16 md:py-24">
        <h1 className="text-4xl text-foreground md:text-5xl">
          Page <Accent>not found</Accent>
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">That page doesn't exist or has moved.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/quote">Get a quote</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/">Home</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
}
