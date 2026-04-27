<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { Award, ArrowRight, TrendingDown, Scale } from "@lucide/svelte";
	import { fly } from "svelte/transition";

	let { plan, currentWeight, onRenew } = $props<{ 
		plan: any, 
		currentWeight: number,
		onRenew: (newWeight: number) => void 
	}>();

	let newWeight = $state(currentWeight);
	
	let totalWorkouts = $derived(plan?.days.reduce((acc: number, day: any) => acc + day.workouts.length, 0) || 0);
	let completedWorkouts = $derived(plan?.days.reduce((acc: number, day: any) => acc + day.workouts.filter((w: any) => w.completed).length, 0) || 0);
	
	let totalMeals = $derived(plan?.days.reduce((acc: number, day: any) => acc + day.meals.length, 0) || 0);
	let loggedMeals = $derived(plan?.days.reduce((acc: number, day: any) => acc + day.meals.filter((m: any) => m.logged).length, 0) || 0);

	let overallProgress = $derived(Math.round(((completedWorkouts + loggedMeals) / (totalWorkouts + totalMeals)) * 100));
</script>

<div class="max-w-2xl mx-auto py-12 px-4 space-y-8" in:fly={{ y: 20, duration: 600 }}>
	<header class="text-center space-y-4">
		<div class="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto shadow-inner">
			<Award class="h-10 w-10" />
		</div>
		<div class="space-y-2">
			<h2 class="text-4xl font-black tracking-tight">Week 1 Complete!</h2>
			<p class="text-muted-foreground text-lg">You've finished your first 7 days. Let's see how you did.</p>
		</div>
	</header>

	<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
		<Card.Root class="bg-primary text-primary-foreground border-none shadow-xl">
			<Card.Content class="p-6 flex flex-col items-center text-center space-y-2">
				<span class="text-5xl font-black">{overallProgress}%</span>
				<span class="text-sm font-bold uppercase tracking-widest opacity-80">Completion Rate</span>
			</Card.Content>
		</Card.Root>

		<Card.Root class="border-2 border-primary/20 bg-background shadow-lg">
			<Card.Content class="p-6 flex flex-col items-center text-center space-y-2">
				<div class="flex items-center gap-2 text-primary">
					<TrendingDown class="h-5 w-5" />
					<span class="text-sm font-bold uppercase tracking-widest">Consistency</span>
				</div>
				<span class="text-2xl font-bold">{completedWorkouts} Workouts</span>
				<span class="text-sm text-muted-foreground">{loggedMeals} Meals Logged</span>
			</Card.Content>
		</Card.Root>
	</div>

	<Card.Root class="border-none shadow-md bg-secondary/20">
		<Card.Header>
			<Card.Title class="flex items-center gap-2">
				<Scale class="h-5 w-5 text-primary" />
				Progress Check-in
			</Card.Title>
			<Card.Description>Updating your weight helps the AI refine your next week's plan.</Card.Description>
		</Card.Header>
		<Card.Content class="space-y-6">
			<div class="space-y-3">
				<label for="new-weight" class="text-sm font-bold">Current Weight (kg)</label>
				<div class="relative">
					<input 
						type="number" 
						id="new-weight" 
						bind:value={newWeight}
						class="w-full p-4 rounded-2xl border-2 border-muted focus:border-primary focus:outline-none transition-all text-2xl font-bold pr-16 bg-background"
					/>
					<span class="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">kg</span>
				</div>
				<p class="text-xs text-muted-foreground">Previous: {currentWeight.toFixed(1)}kg</p>
			</div>
		</Card.Content>
		<Card.Footer>
			<Button onclick={() => onRenew(newWeight)} size="lg" class="w-full rounded-2xl h-14 text-lg font-bold shadow-lg">
				Generate Next Week's Plan
				<ArrowRight class="ml-2 h-5 w-5" />
			</Button>
		</Card.Footer>
	</Card.Root>
</div>
