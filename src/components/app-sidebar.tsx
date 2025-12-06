// "use client"

// import * as React from "react"
// import {
//   BookOpen,
//   Bot,
//   Command,
//   Frame,
//   LifeBuoy,
//   Map,
//   PieChart,
//   Send,
//   Settings2,
//   SquareTerminal,
// } from "lucide-react"

// import { NavMain } from "@/components/nav-main"
// import { NavProjects } from "@/components/nav-projects"
// import { NavSecondary } from "@/components/nav-secondary"
// import { NavUser } from "@/components/nav-user"
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/ui/sidebar"

// const data = {
//   user: {
//     name: "shadcn",
//     email: "m@example.com",
//     avatar: "/avatars/shadcn.jpg",
//   },
//   navMain: [
//     {
//       title: "Playground",
//       url: "#",
//       icon: SquareTerminal,
//       isActive: true,
//       items: [
//         {
//           title: "History",
//           url: "#",
//         },
//         {
//           title: "Starred",
//           url: "#",
//         },
//         {
//           title: "Settings",
//           url: "#",
//         },
//       ],
//     },
//     {
//       title: "Models",
//       url: "#",
//       icon: Bot,
//       items: [
//         {
//           title: "Genesis",
//           url: "#",
//         },
//         {
//           title: "Explorer",
//           url: "#",
//         },
//         {
//           title: "Quantum",
//           url: "#",
//         },
//       ],
//     },
//     {
//       title: "Documentation",
//       url: "#",
//       icon: BookOpen,
//       items: [
//         {
//           title: "Introduction",
//           url: "#",
//         },
//         {
//           title: "Get Started",
//           url: "#",
//         },
//         {
//           title: "Tutorials",
//           url: "#",
//         },
//         {
//           title: "Changelog",
//           url: "#",
//         },
//       ],
//     },
//     {
//       title: "Settings",
//       url: "#",
//       icon: Settings2,
//       items: [
//         {
//           title: "General",
//           url: "#",
//         },
//         {
//           title: "Team",
//           url: "#",
//         },
//         {
//           title: "Billing",
//           url: "#",
//         },
//         {
//           title: "Limits",
//           url: "#",
//         },
//       ],
//     },
//   ],
//   navSecondary: [
//     {
//       title: "Support",
//       url: "#",
//       icon: LifeBuoy,
//     },
//     {
//       title: "Feedback",
//       url: "#",
//       icon: Send,
//     },
//   ],
//   projects: [
//     {
//       name: "Design Engineering",
//       url: "#",
//       icon: Frame,
//     },
//     {
//       name: "Sales & Marketing",
//       url: "#",
//       icon: PieChart,
//     },
//     {
//       name: "Travel",
//       url: "#",
//       icon: Map,
//     },
//   ],
// }

// export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
//   return (
//     <Sidebar
//       className="top-[--header-height] !h-[calc(100svh-var(--header-height))]"
//       {...props}
//     >
//       <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton size="lg" asChild>
//               <a href="#">
//                 {/* <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
//                   <Command className="size-4" />
//                 </div> */}
//                 {/* <div className="grid flex-1 text-left text-sm leading-tight">
//                   <span className="truncate font-semibold">Acme Inc</span>
//                   <span className="truncate text-xs">Enterprise</span>
//                 </div> */}
//               </a>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>
//       <SidebarContent>
//         <NavMain items={data.navMain} />
//         <NavProjects projects={data.projects} />
//         <NavSecondary items={data.navSecondary} className="mt-auto" />
//       </SidebarContent>
//       <SidebarFooter>
//         <NavUser user={data.user} />
//       </SidebarFooter>
//     </Sidebar>
//   )
// }


"use client"

import * as React from "react"
import {
  Users,
  FileText,
  Shield,
  LayoutDashboard,
  LifeBuoy,
  Send,
  Settings2,
  LogOut,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

/* =====================================================
   ✅ ADMIN-ONLY SIDEBAR DATA
===================================================== */

const data = {
  user: {
    name: "Admin",
    email: "admin@example.com",
    avatar: "/avatar.png",
  },

  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Users",
      url: "/admin/users",
      icon: Users,
    },
    {
      title: "Blogs",
      url: "/admin/blogs",
      icon: FileText,
    },
    {
      title: "Admin Settings",
      url: "/admin/settings",
      icon: Settings2,
    },
  ],

  navSecondary: [
    {
      title: "Support",
      url: "/support",
      icon: LifeBuoy,
    },
    {
      title: "Feedback",
      url: "/feedback",
      icon: Send,
    },
  ],

  projects: [], // ✅ Removed unnecessary sections
}

/* =====================================================
   ✅ MODERN ADMIN SIDEBAR UI
===================================================== */

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (


    // <Sidebar
    //   className="
    //     fixed left-0 top-0 
    //     max-h-full  /* Makes it full viewport height */
    //     w-64  /* Fixed width of 16rem (256px) */
    //     overflow-y-auto 
    //     bg-gradient-to-b from-black via-gray-950 to-black 
    //     border-r border-gray-800 
    //     text-white
    //     transition-all
    //     duration-300
    //     ease-in-out
    //     transform-none
    //     mt-9
    //     z-10
    //     pt-[--header-height]  /* Add padding to account for header */
    //   "
    //   {...props}
    // >

    <Sidebar
      className="
    fixed left-0 top-0 
    h-screen  /* Full viewport height */
    w-64  /* Fixed width */
    overflow-y-auto 
    bg-gradient-to-b from-black via-gray-950 to-black 
    border-r border-gray-800 
    text-white
    transition-all
    duration-300
    ease-in-out
    transform-none
    mt-9
    pt-[--header-height]  /* Push content below header */
    pb-4  /* Add some bottom padding */
    flex flex-col  /* Enable flex layout */
  "
      {...props}
    >
      {/* ================= HEADER ================= */}
      <SidebarHeader className="border-b border-gray-800">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/admin" className="flex items-center gap-3 px-3 py-2">
                <div className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
                  <Shield className="size-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-bold">Admin Panel</span>
                  <span className="text-xs text-gray-400">Super Access</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ================= MAIN CONTENT ================= */}
      <SidebarContent className="px-2 py-4 ">
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto mb-2" />
      </SidebarContent>

      {/* ================= FOOTER ================= */}
      <SidebarFooter className="border-t border-gray-800 p-2 mb-2">
        <NavUser user={data.user} />

        <SidebarMenu className="mt-2">
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => console.log("Logout")}
              className="text-red-500 hover:bg-red-500/10"
            >
              <LogOut className="size-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
