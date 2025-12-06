// "use client"

// import {
//   BadgeCheck,
//   Bell,
//   ChevronsUpDown,
//   CreditCard,
//   LogOut,
//   Sparkles,
// } from "lucide-react"

// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "@/components/ui/avatar"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import {
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   useSidebar,
// } from "@/components/ui/sidebar"

// export function NavUser({
//   user,
// }: {
//   user: {
//     name: string
//     email: string
//     avatar: string
//   }
// }) {
//   const { isMobile } = useSidebar()

//   return (
//     <SidebarMenu>
//       <SidebarMenuItem>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <SidebarMenuButton
//               size="lg"
//               className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
//             >
//               {/* <Avatar className="h-8 w-8 rounded-lg">
//                 <AvatarImage src={user.avatar} alt={user.name} />
//                 <AvatarFallback className="rounded-lg">CN</AvatarFallback>
//               </Avatar> */}
//               <Avatar>
//                 <AvatarImage src="/avatars/default-avatar.jpg" alt="User" />
//                 <AvatarFallback>CN</AvatarFallback>
//               </Avatar>
//               <div className="grid flex-1 text-left text-sm leading-tight">
//                 <span className="truncate font-semibold">{user.name}</span>
//                 <span className="truncate text-xs">{user.email}</span>
//               </div>
//               <ChevronsUpDown className="ml-auto size-4" />
//             </SidebarMenuButton>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent
//             className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
//             side={isMobile ? "bottom" : "right"}
//             align="end"
//             sideOffset={4}
//           >
//             <DropdownMenuLabel className="p-0 font-normal">
//               <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
//                 <Avatar className="h-8 w-8 rounded-lg">
//                   <AvatarImage src={user.avatar} alt={user.name} />
//                   <AvatarFallback className="rounded-lg">CN</AvatarFallback>
//                 </Avatar>
//                 <div className="grid flex-1 text-left text-sm leading-tight">
//                   <span className="truncate font-semibold">{user.name}</span>
//                   <span className="truncate text-xs">{user.email}</span>
//                 </div>
//               </div>
//             </DropdownMenuLabel>
//             <DropdownMenuSeparator />
//             <DropdownMenuGroup>
//               <DropdownMenuItem>
//                 <Sparkles />
//                 Upgrade to Pro
//               </DropdownMenuItem>
//             </DropdownMenuGroup>
//             <DropdownMenuSeparator />
//             <DropdownMenuGroup>
//               <DropdownMenuItem>
//                 <BadgeCheck />
//                 Account
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <CreditCard />
//                 Billing
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 <Bell />
//                 Notifications
//               </DropdownMenuItem>
//             </DropdownMenuGroup>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem>
//               <LogOut />
//               Log out
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </SidebarMenuItem>
//     </SidebarMenu>
//   )
// }


// "use client"

// import {
//   BadgeCheck,
//   Bell,
//   ChevronsUpDown,
//   CreditCard,
//   LogOut,
//   Sparkles,
// } from "lucide-react"

// import {
//   Avatar,
//   AvatarFallback,
//   AvatarImage,
// } from "@/components/ui/avatar"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import {
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   useSidebar,
// } from "@/components/ui/sidebar"

// export function NavUser({
//   user,
// }: {
//   user: {
//     name: string
//     email: string
//     avatar: string
//   }
// }) {
//   const { isMobile } = useSidebar()

//   return (
//     <SidebarMenu>
//       <SidebarMenuItem>
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <SidebarMenuButton
//               size="lg"
//               className="
//                 flex items-center gap-3 rounded-lg px-3 py-2 
//                 text-gray-200 transition-all
//                 hover:bg-blue-600/15 hover:text-blue-400
//                 data-[state=open]:bg-blue-600/20
//                 data-[state=open]:text-blue-400
//               "
//             >
//               {/* ✅ USER AVATAR */}
//               <Avatar className="h-9 w-9 rounded-lg border border-gray-700">
//                 <AvatarImage src={user.avatar} alt={user.name} />
//                 <AvatarFallback className="rounded-lg bg-gray-800 text-white">
//                   CN
//                 </AvatarFallback>
//               </Avatar>

//               {/* ✅ USER INFO */}
//               <div className="grid flex-1 text-left text-sm leading-tight">
//                 <span className="truncate font-semibold">
//                   {user.name}
//                 </span>
//                 <span className="truncate text-xs text-gray-400">
//                   {user.email}
//                 </span>
//               </div>

//               <ChevronsUpDown className="ml-auto size-4 text-gray-400" />
//             </SidebarMenuButton>
//           </DropdownMenuTrigger>

//           {/* ✅ DROPDOWN PANEL */}
//           <DropdownMenuContent
//             className="
//               w-[--radix-dropdown-menu-trigger-width]
//               min-w-56 rounded-lg
//               bg-black border border-gray-800 text-white
//             "
//             side={isMobile ? "bottom" : "right"}
//             align="end"
//             sideOffset={4}
//           >
//             {/* ✅ DROPDOWN HEADER */}
//             <DropdownMenuLabel className="p-2 font-normal">
//               <div className="flex items-center gap-3 text-left text-sm">
//                 <Avatar className="h-9 w-9 rounded-lg border border-gray-700">
//                   <AvatarImage src={user.avatar} alt={user.name} />
//                   <AvatarFallback className="rounded-lg bg-gray-800 text-white">
//                     CN
//                   </AvatarFallback>
//                 </Avatar>
//                 <div className="grid flex-1 leading-tight">
//                   <span className="truncate font-semibold">
//                     {user.name}
//                   </span>
//                   <span className="truncate text-xs text-gray-400">
//                     {user.email}
//                   </span>
//                 </div>
//               </div>
//             </DropdownMenuLabel>

//             <DropdownMenuSeparator className="bg-gray-800" />

//             {/* ✅ UPGRADE */}
//             <DropdownMenuGroup>
//               <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
//                 <Sparkles className="size-4" />
//                 Upgrade to Pro
//               </DropdownMenuItem>
//             </DropdownMenuGroup>

//             <DropdownMenuSeparator className="bg-gray-800" />

//             {/* ✅ ACCOUNT OPTIONS */}
//             <DropdownMenuGroup>
//               <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
//                 <BadgeCheck className="size-4" />
//                 Account
//               </DropdownMenuItem>

//               <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
//                 <CreditCard className="size-4" />
//                 Billing
//               </DropdownMenuItem>

//               <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
//                 <Bell className="size-4" />
//                 Notifications
//               </DropdownMenuItem>
//             </DropdownMenuGroup>

//             <DropdownMenuSeparator className="bg-gray-800" />

//             {/* ✅ LOGOUT */}
//             <DropdownMenuItem className="text-red-400 hover:bg-red-500/10">
//               <LogOut className="size-4" />
//               Log out
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </SidebarMenuItem>
//     </SidebarMenu>
//   )
// }


"use client";

import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

interface User {
  name: string | null;
  email: string | null;
  avatar?: string | null;
}

interface NavUserProps {
  user: User | null; // null if not logged in
}

export function NavUser({ user }: NavUserProps) {
  const { isMobile } = useSidebar();

  // Fallback initials
  const getInitials = (name: string | null) => {
    if (!name) return "NA";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="
                flex items-center gap-3 rounded-lg px-3 py-2 
                text-gray-200 transition-all
                hover:bg-blue-600/15 hover:text-blue-400
                data-[state=open]:bg-blue-600/20
                data-[state=open]:text-blue-400
              "
            >
              {/* USER AVATAR */}
              <Avatar className="h-9 w-9 rounded-lg border border-gray-700">
                {user?.avatar ? (
                  <AvatarImage src={user.avatar} alt={user.name || "User"} />
                ) : (
                  <AvatarFallback className="rounded-lg bg-gray-800 text-white">
                    {getInitials(user?.name || null)}
                  </AvatarFallback>
                )}
              </Avatar>

              {/* USER INFO */}
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {user?.name || "Guest"}
                </span>
                <span className="truncate text-xs text-gray-400">
                  {user?.email || "Not logged in"}
                </span>
              </div>

              <ChevronsUpDown className="ml-auto size-4 text-gray-400" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          {/* DROPDOWN PANEL */}
          <DropdownMenuContent
            className="
              w-[--radix-dropdown-menu-trigger-width]
              min-w-56 rounded-lg
              bg-black border border-gray-800 text-white
            "
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            {/* DROPDOWN HEADER */}
            <DropdownMenuLabel className="p-2 font-normal">
              <div className="flex items-center gap-3 text-left text-sm">
                <Avatar className="h-9 w-9 rounded-lg border border-gray-700">
                  {user?.avatar ? (
                    <AvatarImage src={user.avatar} alt={user.name || "User"} />
                  ) : (
                    <AvatarFallback className="rounded-lg bg-gray-800 text-white">
                      {getInitials(user?.name || null)}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="grid flex-1 leading-tight">
                  <span className="truncate font-semibold">
                    {user?.name || "Guest"}
                  </span>
                  <span className="truncate text-xs text-gray-400">
                    {user?.email || "Not logged in"}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-gray-800" />

            {/* UPGRADE */}
            <DropdownMenuGroup>
              <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
                <Sparkles className="size-4" />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-gray-800" />

            {/* ACCOUNT OPTIONS */}
            <DropdownMenuGroup>
              <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
                <BadgeCheck className="size-4" />
                Account
              </DropdownMenuItem>

              <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
                <CreditCard className="size-4" />
                Billing
              </DropdownMenuItem>

              <DropdownMenuItem className="hover:bg-blue-600/15 hover:text-blue-400">
                <Bell className="size-4" />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-gray-800" />

            {/* LOGOUT */}
            <DropdownMenuItem className="text-red-400 hover:bg-red-500/10">
              <LogOut className="size-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
