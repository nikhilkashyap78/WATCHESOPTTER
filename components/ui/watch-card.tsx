import Link from "next/link";
import Image from "next/image";
import type { Watch } from "@/lib/types";
import { placeholderImages } from "@/lib/placeholder-images.json";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface WatchCardProps {
    watch: Watch;
}

export function WatchCard({ watch }: WatchCardProps) {
    const image = placeholderImages.find((p) => p.id === watch.imageId);

    return (
        <Link href={`/collection`} className="group"> {/* Changed to /collection as per project structure, user had /collections/${id} which doesn't exist yet */}
            <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 bg-white border-stone-200">
                <CardHeader className="p-0">
                    <div className="relative aspect-square w-full bg-stone-100">
                        {image && (
                            <Image
                                src={image.imageUrl}
                                alt={watch.name}
                                fill
                                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        )}
                    </div>
                </CardHeader>
                <CardContent className="p-6">
                    <CardTitle className="font-serif text-2xl text-stone-900">{watch.name}</CardTitle>
                    <CardDescription className="mt-2 line-clamp-2 text-stone-500">
                        {watch.description}
                    </CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                    <p className="text-lg font-semibold text-amber-600">{watch.price}</p>
                    <div className="flex items-center text-sm font-semibold text-stone-900 group-hover:text-amber-600 transition-colors">
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
                    </div>
                </CardFooter>
            </Card>
        </Link>
    );
}
