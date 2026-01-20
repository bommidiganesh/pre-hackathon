import Roadmap from "@/components/roadmap/Roadmap";

export default function RoadmapPage({ params }: { params: { career: string } }) {
  const careerName = decodeURIComponent(params.career).replace(/-/g, ' ');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl font-bold capitalize">
          Your Roadmap to Becoming a {careerName}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          An AI-generated guide to help you achieve your career goals.
        </p>
      </div>
      <Roadmap career={params.career} careerName={careerName} />
    </div>
  );
}
