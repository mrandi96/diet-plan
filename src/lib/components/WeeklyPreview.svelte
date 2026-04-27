<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Calendar } from "@lucide/svelte";
	import type { PlanData, Meal } from "$lib/stores/planStore.svelte";

	let { plan, activeIndex, onSelect } = $props<{ 
		plan: PlanData | null, 
		activeIndex: number, 
		onSelect: (index: number) => void 
	}>();
</script>

<div class="space-y-4">
	<div class="flex items-center justify-between">
		<h2 class="text-xl font-semibold flex items-center gap-2">
			<Calendar class="h-5 w-5 text-primary" />
			Weekly Planner
		</h2>
	</div>

	<div class="flex gap-3 overflow-x-auto pt-2 pb-6 px-2 scrollbar-hide md:grid md:grid-cols-7 md:overflow-visible">
		{#if plan}
			{#each plan.days as item, i}
				<button onclick={() => onSelect(i)} class="text-left">
					<Card.Root class="min-w-[100px] h-full border-none shadow-sm transition-all hover:scale-105 {i === activeIndex ? 'bg-primary text-primary-foreground' : 'bg-background'}">
						<Card.Content class="p-4 flex flex-col items-center text-center space-y-2">
							<span class="text-xs font-medium uppercase tracking-wider {i === activeIndex ? 'text-primary-foreground/80' : 'text-muted-foreground'}">
								{item.day}
							</span>
							<span class="text-2xl font-bold">{item.date.includes(' ') ? item.date.split(' ')[1] : item.date}</span>
							<div class="w-1.5 h-1.5 rounded-full {i === activeIndex ? 'bg-background' : 'bg-primary/30'}"></div>
							<p class="text-[10px] leading-tight font-medium opacity-80 line-clamp-2">
								{item.meals.find((m: Meal) => m.name === 'Dinner')?.plan || item.meals[0]?.plan || "Planned Meal"}
							</p>
						</Card.Content>
					</Card.Root>
				</button>
			{/each}
		{/if}
	</div>
</div>
