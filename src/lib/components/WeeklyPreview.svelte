<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Calendar } from "@lucide/svelte";

	const week = [
		{ day: "Mon", date: "27", meal: "Lentil Soup", active: true },
		{ day: "Tue", date: "28", meal: "Chicken Stir-fry", active: false },
		{ day: "Wed", date: "29", meal: "Vegetable Curry", active: false },
		{ day: "Thu", date: "30", meal: "Tofu Tacos", active: false },
		{ day: "Fri", date: "01", meal: "Grilled Fish", active: false },
		{ day: "Sat", date: "02", meal: "Chef's Salad", active: false },
		{ day: "Sun", date: "03", meal: "Roasted Root Veggies", active: false }
	];
</script>

<div class="space-y-4">
	<div class="flex items-center justify-between">
		<h2 class="text-xl font-semibold flex items-center gap-2">
			<Calendar class="h-5 w-5 text-primary" />
			Weekly Planner
		</h2>
		<button class="text-sm text-primary font-medium hover:underline">View Full Calendar</button>
	</div>

	<div class="flex gap-3 overflow-x-auto pt-2 pb-6 px-2 scrollbar-hide md:grid md:grid-cols-7 md:overflow-visible">
		{#each week as item}
			<Card.Root class="min-w-[100px] border-none shadow-sm transition-all hover:scale-105 {item.active ? 'bg-primary text-primary-foreground' : 'bg-background'}">
				<Card.Content class="p-4 flex flex-col items-center text-center space-y-2">
					<span class="text-xs font-medium uppercase tracking-wider {item.active ? 'text-primary-foreground/80' : 'text-muted-foreground'}">
						{item.day}
					</span>
					<span class="text-2xl font-bold">{item.date}</span>
					<div class="w-1.5 h-1.5 rounded-full {item.active ? 'bg-background' : 'bg-primary/30'}"></div>
					<p class="text-[10px] leading-tight font-medium opacity-80 line-clamp-2">
						{item.meal}
					</p>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>
</div>
