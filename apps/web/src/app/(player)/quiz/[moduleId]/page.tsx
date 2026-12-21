import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { course, findModule } from '@nms/content';
import { ModuleQuiz } from '@/components/ModuleQuiz';

export function generateStaticParams() {
  return course.modules.filter((m) => m.quiz).map((m) => ({ moduleId: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}): Promise<Metadata> {
  const { moduleId } = await params;
  const mod = findModule(moduleId);
  return { title: mod?.quiz ? `${mod.quiz.title}: ${mod.title}` : 'Quiz not found' };
}

export default async function ModuleQuizPage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params;
  const mod = findModule(moduleId);
  if (!mod?.quiz) notFound();
  return <ModuleQuiz module={mod} quiz={mod.quiz} />;
}
