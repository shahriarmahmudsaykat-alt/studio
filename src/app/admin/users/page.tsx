import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, PlusCircle, File, ListFilter } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const users = [
  {
    name: "Liam Johnson",
    email: "liam@example.com",
    role: "Customer",
    joined: "2023-06-23",
    avatar: "https://picsum.photos/seed/u1/40/40",
  },
  {
    name: "Olivia Smith",
    email: "olivia@example.com",
    role: "Partner",
    joined: "2023-06-24",
    avatar: "https://picsum.photos/seed/u2/40/40",
  },
  {
    name: "Noah Williams",
    email: "noah@example.com",
    role: "Courier",
    joined: "2023-06-25",
    avatar: "https://picsum.photos/seed/u3/40/40",
  },
  {
    name: "Emma Brown",
    email: "emma@example.com",
    role: "Customer",
    joined: "2023-06-26",
    avatar: "https://picsum.photos/seed/u4/40/40",
  },
  {
    name: "James Jones",
    email: "james@example.com",
    role: "Partner",
    joined: "2023-06-27",
    avatar: "https://picsum.photos/seed/u5/40/40",
  },
];

const getRoleBadge = (role: string) => {
  switch (role) {
    case "Customer":
      return <Badge variant="outline">Customer</Badge>;
    case "Partner":
      return <Badge variant="secondary">Partner</Badge>;
    case "Courier":
      return <Badge className="bg-blue-500/20 text-blue-700">Courier</Badge>;
    default:
      return <Badge>{role}</Badge>;
  }
};

export default function AdminUsersPage() {
  return (
    <Tabs defaultValue="all">
        <div className="flex items-center">
            <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="customer">Customers</TabsTrigger>
                <TabsTrigger value="partner">Partners</TabsTrigger>
                <TabsTrigger value="courier">Couriers</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 gap-1">
                            <ListFilter className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                Filter
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                     <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by role</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem checked>
                        Customer
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Partner</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>
                        Courier
                        </DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                 <Button size="sm" variant="outline" className="h-8 gap-1">
                  <File className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Export
                  </span>
                </Button>
                <Button size="sm" className="h-8 gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Add User
                    </span>
                </Button>
            </div>
        </div>
        <TabsContent value="all">
            <Card>
            <CardHeader>
                <CardTitle>Users</CardTitle>
                <CardDescription>
                Manage all users in the system.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                    <TableRow key={user.email}>
                        <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar>
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">
                                {user.email}
                            </div>
                            </div>
                        </div>
                        </TableCell>
                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                        <TableCell>{user.joined}</TableCell>
                        <TableCell className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Suspend Account</DropdownMenuItem>
                             <DropdownMenuSeparator />
                             <DropdownMenuItem className="text-red-500">Delete User</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            <CardFooter>
                <div className="text-xs text-muted-foreground">
                    Showing <strong>1-5</strong> of <strong>{users.length}</strong> users
                </div>
            </CardFooter>
            </Card>
        </TabsContent>
    </Tabs>
  );
}
