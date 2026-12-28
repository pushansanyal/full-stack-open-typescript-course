interface CoursePartBase { name: string; exerciseCount: number }
interface CoursePartBasic extends CoursePartBase { kind: 'basic'; description: string }
interface CoursePartGroup extends CoursePartBase { kind: 'group'; groupProjectCount: number }
interface CoursePartBackground extends CoursePartBase { kind: 'background'; description: string; backgroundMaterial: string }
type CoursePart = CoursePartBasic | CoursePartGroup | CoursePartBackground;
const parts: CoursePart[] = [
  { name: 'Fundamentals', exerciseCount: 10, description: 'This is an awesome course part', kind: 'basic' },
  { name: 'Using props to pass data', exerciseCount: 7, groupProjectCount: 3, kind: 'group' },
  { name: 'Basics of type Narrowing', exerciseCount: 7, description: 'How to go from unknown to string', kind: 'basic' },
  { name: 'Deeper type usage', exerciseCount: 14, description: 'Confusing description', backgroundMaterial: 'https://type-level-typescript.com/template-literal-types', kind: 'background' },
  { name: 'TypeScript in frontend', exerciseCount: 10, description: 'a hard part', kind: 'basic' }
];
const assertNever = (value: never): never => { throw new Error(String(value)); };
const Part = ({ part }: { part: CoursePart }) => {
  switch (part.kind) {
    case 'basic': return <p>{part.name} {part.exerciseCount} — {part.description}</p>;
    case 'group': return <p>{part.name} {part.exerciseCount} — {part.groupProjectCount} projects</p>;
    case 'background': return <p>{part.name} {part.exerciseCount} — {part.description} <a href={part.backgroundMaterial}>Material</a></p>;
    default: return assertNever(part);
  }
};
export default function App() {
  return <main><h1>Half Stack application development</h1>{parts.map(part => <Part key={part.name} part={part} />)}
    <p>Total exercises: {parts.reduce((sum, part) => sum + part.exerciseCount, 0)}</p></main>;
}

