<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Activity, Flame, Droplets, Target } from "@lucide/svelte";

	let { dayData } = $props<{ dayData: any }>();

	let calories = $derived(dayData?.calories || 0);
	let protein = $derived(dayData?.protein || 0);
	let carbs = $derived(dayData?.carbs || 0);
	let fat = $derived(dayData?.fat || 0);
</script>

<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
	<Card.Root class="bg-primary/5 border-primary/20">
		<Card.Content class="p-4 flex flex-col items-center text-center">
			<div class="p-2 bg-primary/10 rounded-full text-primary mb-2">
				<Flame class="h-5 w-5" />
			</div>
			<span class="text-2xl font-bold">{calories}</span>
			<span class="text-[10px] uppercase font-bold text-muted-foreground">Calories</span>
		</Card.Content>
	</Card.Root>

	<Card.Root class="bg-blue-500/5 border-blue-500/20">
		<Card.Content class="p-4 flex flex-col items-center text-center">
			<div class="p-2 bg-blue-500/10 rounded-full text-blue-500 mb-2">
				<Activity class="h-5 w-5" />
			</div>
			<span class="text-2xl font-bold">{protein}g</span>
			<span class="text-[10px] uppercase font-bold text-muted-foreground">Protein</span>
		</Card.Content>
	</Card.Root>

	<Card.Root class="bg-orange-500/5 border-orange-500/20">
		<Card.Content class="p-4 flex flex-col items-center text-center">
			<div class="p-2 bg-orange-500/10 rounded-full text-orange-500 mb-2">
				<Target class="h-5 w-5" />
			</div>
			<span class="text-2xl font-bold">{carbs}g</span>
			<span class="text-[10px] uppercase font-bold text-muted-foreground">Carbs</span>
		</Card.Content>
	</Card.Root>

	<Card.Root class="bg-yellow-500/5 border-yellow-500/20">
		<Card.Content class="p-4 flex flex-col items-center text-center">
			<div class="p-2 bg-yellow-500/10 rounded-full text-yellow-500 mb-2">
				<Droplets class="h-5 w-5" />
			</div>
			<span class="text-2xl font-bold">{fat}g</span>
			<span class="text-[10px] uppercase font-bold text-muted-foreground">Fat</span>
		</Card.Content>
	</Card.Root>
</div>
