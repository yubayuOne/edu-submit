import { CardItem } from "@/components/card-class"

const subjects = [
  {
    title: "Matematika",
    description: "Tugas hitungan & latihan",
    image: "https://avatar.vercel.sh/mtk",
    href: "/dashboard/mtk",
  },
  {
    title: "Bahasa Indonesia",
    description: "Essay & laporan",
    image: "https://avatar.vercel.sh/indo",
    href: "/dashboard/indo",
  },
  {
    title: "Bahasa Inggris",
    description: "Quiz & speaking",
    image: "https://avatar.vercel.sh/eng",
    href: "/dashboard/inggris",
  },
]

export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {subjects.map((item) => (
        <CardItem key={item.title} {...item} />
      ))}
    </div>
  )
}