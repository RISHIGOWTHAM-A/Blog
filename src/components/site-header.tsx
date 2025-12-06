// "use client"

// import { SidebarIcon } from "lucide-react"

// import { SearchForm } from "@/components/search-form"
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb"
// import { Button } from "@/components/ui/button"
// import { Separator } from "@/components/ui/separator"
// import { useSidebar } from "@/components/ui/sidebar"

// export function SiteHeader() {
//   const { toggleSidebar } = useSidebar()

//   return (
//     <header className="flex sticky top-0 z-50 w-full items-center border-b bg-background">
//       <div className="flex h-[--header-height] w-full items-center gap-2 px-4">
//         <Button
//           className="h-8 w-8"
//           variant="ghost"
//           size="icon"
//           onClick={toggleSidebar}
//         >
//           <SidebarIcon />
//         </Button>
//         <Separator orientation="vertical" className="mr-2 h-4" />
//         <Breadcrumb className="hidden sm:block">
//           <BreadcrumbList>
//             <BreadcrumbItem>
//               <BreadcrumbLink href="/">
//                 Home
//               </BreadcrumbLink>
//             </BreadcrumbItem>
//             <BreadcrumbSeparator />
//             <BreadcrumbItem>
//               <BreadcrumbPage>Dashboard</BreadcrumbPage>
//             </BreadcrumbItem>
//           </BreadcrumbList>
//         </Breadcrumb>
//         <SearchForm className="w-full sm:ml-auto sm:w-auto" />
//       </div>
//     </header>
//   )
// }


"use client"

import { SidebarIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/components/ui/sidebar"

export function SiteHeader() {
  const { toggleSidebar } = useSidebar()

  return (
    <header
      className="
        sticky top-0 z-50 w-full
        border-b border-gray-800
        bg-black
      "
    >
      <div className="flex h-[--header-height] w-full items-center gap-3 px-4">
        {/* ✅ SIDEBAR TOGGLE */}
        <Button
          className="
            h-9 w-9 text-gray-300
            hover:bg-blue-600/15 hover:text-blue-400
            transition
          "
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
        >
          <SidebarIcon className="size-5" />
        </Button>

        {/* ✅ DIVIDER */}
        <Separator
          orientation="vertical"
          className="mr-2 h-5 bg-gray-800"
        />

        {/* ✅ BREADCRUMB */}
        <Breadcrumb className="hidden sm:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink
                href="/"
                className="text-gray-400 hover:text-blue-400"
              >
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator className="text-gray-600" />

            <BreadcrumbItem>
              <BreadcrumbPage className="text-gray-200">
                Dashboard
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* ✅ SEARCH */}
        {/* <SearchForm className="w-full sm:ml-auto sm:w-auto" /> */}
      </div>
    </header>
  )
}
