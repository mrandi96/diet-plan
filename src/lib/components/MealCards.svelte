<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { Coffee, Sun, Moon, UtensilsCrossed, Check, Info } from "@lucide/svelte";
	import type { Meal } from "$lib/stores/planStore.svelte";

	let { meals = [], onToggle } = $props<{ meals?: Meal[], onToggle: (name: string) => void }>();

	const icons = {
		"Breakfast": Coffee,
		"Lunch": Sun,
		"Dinner": Moon,
		"Snacks": UtensilsCrossed
	};

	const colors = {
		"Breakfast": "border-primary/20 bg-primary/5",
		"Lunch": "border-secondary/50 bg-secondary/10",
		"Dinner": "border-primary/20 bg-primary/5",
		"Snacks": "border-secondary/50 bg-secondary/10"
	};

	function openInfo(plan: string) {
		const query = encodeURIComponent(`${plan} recipe how to cook`);
		window.open(`https://www.google.com/search?q=${query}`, '_blank');
	}
</script>

<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
	{#each meals as meal}
		{@const Icon = icons[meal.name as keyof typeof icons] || UtensilsCrossed}
		{@const colorClass = colors[meal.name as keyof typeof colors] || "border-muted bg-muted/20"}
		<Card.Root class="border-2 shadow-sm overflow-hidden flex flex-col transition-all {colorClass}">
			<Card.Header class="pb-2 flex-none">
				<div class="flex justify-between items-center h-10">
					<div class="flex items-center gap-2">
						<div class="p-2 rounded-lg bg-primary/10 text-primary">
							<Icon class="h-6 w-6" />
						</div>
						<button 
							class="text-muted-foreground hover:text-primary transition-colors"
							onclick={() => openInfo(meal.plan)}
							title="View recipe & info"
						>
							<Info class="h-4 w-4" />
						</button>
					</div>
					{#if meal.logged}
						<div class="rounded-full bg-primary text-primary-foreground p-1.5 shadow-sm">
							<Check class="h-4 w-4" />
						</div>
					{/if}
				</div>
				<Card.Title class="text-lg mt-3 text-foreground">{meal.name}</Card.Title>
			</Card.Header>
			<Card.Content class="flex-grow">
				<p class="text-sm text-muted-foreground dark:text-muted-foreground/90 italic">"{meal.plan}"</p>
			</Card.Content>
			<Card.Footer class="pt-2 flex-none">
				<Button 
					variant={meal.logged ? "outline" : "default"} 
					size="sm" 
					class="w-full rounded-full transition-all"
					onclick={() => onToggle(meal.name)}
				>
					{meal.logged ? "Logged" : "Log Meal"}
				</Button>
			</Card.Footer>
		</Card.Root>
	{/each}
</div>
