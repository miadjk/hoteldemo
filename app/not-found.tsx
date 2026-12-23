import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="page section text-center">
      <h1 className="title-xl">This path ends at the sand</h1>
      <p className="mx-auto mt-5 mb-8 max-w-md text-lg">The page you want is not here. It may have moved, or the link may be mistyped.</p>
      <Button href="/">Back to the home page</Button>
    </div>
  );
}
