import { allLessons as lessons } from '@/lib/data/lessons';
import LessonContent from './LessonContent';

export function generateStaticParams() {
  return lessons.map((lesson) => ({
    id: lesson.id.toString(),
  }));
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <LessonContent id={id} />;
}
