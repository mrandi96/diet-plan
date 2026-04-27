<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { Coffee, Sun, Moon, UtensilsCrossed, Check } from "@lucide/svelte";

	let meals = $state([
		{ name: "Breakfast", plan: "Oatmeal with Berries", logged: true, icon: Coffee, color: "border-primary/20 bg-primary/5" },
		{ name: "Lunch", plan: "Quinoa Salad with Chickpeas", logged: false, icon: Sun, color: "border-secondary/50 bg-secondary/10" },
		{ name: "Dinner", plan: "Baked Salmon with Asparagus", logged: false, icon: Moon, color: "border-primary/20 bg-primary/5" },
		{ name: "Snacks", plan: "Almonds & Apple", logged: false, icon: UtensilsCrossed, color: "border-secondary/50 bg-secondary/10" }
	]);

	function toggleLog(name: string) {
		const meal = meals.find(m => m.name === name);
		if (meal) meal.logged = !meal.logged;
	}
</script>

<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
	{#each meals as meal}
		<Card.Root class="border-2 shadow-sm overflow-hidden flex flex-col transition-all {meal.color}">
			<Card.Header class="pb-2 flex-none">
				<div class="flex justify-between items-center h-10">
					<div class="p-2 rounded-lg bg-primary/10 text-primary">
						<meal.icon class="h-6 w-6" />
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
					onclick={() => toggleLog(meal.name)}
				>
					{meal.logged ? "Logged" : "Log Meal"}
				</Button>
			</Card.Footer>
		</Card.Root>
	{/each}
</div>
