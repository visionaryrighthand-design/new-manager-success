import { NextResponse } from 'next/server';
import { course, findModule } from '@nms/content';

/** A module's end-of-module quiz. Fetched by the app when a learner opens it. */
export const dynamic = 'force-static';

export function generateStaticParams() {
  return course.modules.filter((mod) => mod.quiz).map((mod) => ({ moduleId: mod.id }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ moduleId: string }> },
) {
  const { moduleId } = await params;
  const quiz = findModule(moduleId)?.quiz;

  if (!quiz) {
    return NextResponse.json({ error: 'Module quiz not found', moduleId }, { status: 404 });
  }

  // Answers ship here for the same reason they ship with a section: retakes
  // are unlimited and scoring runs offline. What keeps the quiz honest is the
  // UI, which withholds right and wrong until the attempt is submitted.
  return NextResponse.json(quiz);
}
