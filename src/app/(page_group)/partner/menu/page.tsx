import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, MoreHorizontal } from "lucide-react"
import { getMenuForRestaurant } from "@/lib/data"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"


export default function PartnerMenuPage() {
    // We are using a mock restaurant ID here. In a real app, this would come from the logged-in partner's session.
    const menuItems = getMenuForRestaurant('1'); 
    
  return (
    <div>
        <div className="flex justify-between items-center mb-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Your Menu</h2>
                <p className="text-muted-foreground">Manage categories and items for your restaurant.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Item
            </Button>
        </div>

        <div className="space-y-8">
            {['Pizza', 'Pasta', 'Salads'].map(category => (
                <div key={category}>
                    <h3 className="text-2xl font-semibold mb-4">{category}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                       {menuItems.filter(item => item.category === category).map(item => (
                            <Card key={item.id}>
                                <CardHeader className="p-0">
                                    <div className="relative h-40 w-full">
                                        <Image 
                                            src={item.imageUrl || `https://picsum.photos/seed/${item.id}/400/300`} 
                                            alt={item.name} 
                                            fill 
                                            className="object-cover rounded-t-lg"
                                        />
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-semibold text-lg">{item.name}</h4>
                                         <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                                <DropdownMenuItem>Mark as unavailable</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem className="text-red-500">Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                    <p className="text-sm text-muted-foreground h-10">{item.description}</p>
                                    <p className="text-lg font-bold text-primary mt-2">${item.price.toFixed(2)}</p>
                                </CardContent>
                            </Card>
                       ))}
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}
