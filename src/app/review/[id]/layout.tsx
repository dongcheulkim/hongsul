export function generateStaticParams() {
  return [{ id: 'placeholder' }];
}

export const dynamicParams = true;

export default function ReviewIdLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
