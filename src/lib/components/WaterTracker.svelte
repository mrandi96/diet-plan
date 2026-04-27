<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { Droplets, Plus, Minus } from "@lucide/svelte";

	let { goal = 8, logged = 0, onUpdate } = $props<{ 
		goal?: number, 
		logged?: number, 
		onUpdate: (amount: number) => void 
	}>();

	function addGlass() {
		if (logged < 20) onUpdate(logged + 1);
	}

	function removeGlass() {
		if (logged > 0) onUpdate(logged - 1);
	}

	let progress = $derived((logged / goal) * 100);
</script>

<Card.Root class="border-none shadow-sm bg-background">
	<Card.Header class="flex flex-row items-center justify-between pb-2">
		<div class="space-y-1">
			<Card.Title class="text-xl">Hydration</Card.Title>
			<Card.Description>Daily goal: {goal} glasses</Card.Description>
		</div>
		<div class="p-2 rounded-full bg-blue-50 text-blue-500">
			<Droplets class="h-6 w-6" />
		</div>
	</Card.Header>
	<Card.Content>
		<div class="flex items-end justify-between mb-4">
			<div class="flex items-baseline gap-1">
				<span class="text-4xl font-bold text-primary">{logged}</span>
				<span class="text-muted-foreground">/ {goal} glasses</span>
			</div>
			<div class="flex gap-2">
				<Button variant="outline" size="icon" class="rounded-full h-10 w-10 border-2 border-primary/20" onclick={removeGlass}>
					<Minus class="h-5 w-5 text-primary" />
				</Button>
				<Button variant="outline" size="icon" class="rounded-full h-10 w-10 border-2 border-primary/20" onclick={addGlass}>
					<Plus class="h-5 w-5 text-primary" />
				</Button>
			</div>
		</div>
		
		<div class="h-4 w-full bg-secondary/50 rounded-full overflow-hidden">
			<div 
				class="h-full bg-primary transition-all duration-500 ease-out" 
				style="width: {Math.min(progress, 100)}%"
			></div>
		</div>
		
		{#if logged >= goal}
			<p class="text-xs text-primary font-medium mt-3 flex items-center gap-1">
				Goal reached! Stay hydrated.
			</p>
		{/if}
	</Card.Content>
</Card.Root>
