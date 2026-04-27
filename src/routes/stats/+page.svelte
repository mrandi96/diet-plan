<script lang="ts">
	import { planStore } from "$lib/stores/planStore.svelte";
	import StatsView from "$lib/components/StatsView.svelte";
	import * as Card from "$lib/components/ui/card";
	import { Calendar, TrendingUp, Award } from "@lucide/svelte";

	let plan = $derived(planStore.plan);
	
	// Calculate weekly totals/averages
	let weeklyCalories = $derived(plan?.days.reduce((acc, day) => acc + (day.calories || 0), 0) || 0);
	let avgCalories = $derived(plan ? Math.round(weeklyCalories / plan.days.length) : 0);
	
	let totalWorkouts = $derived(plan?.days.reduce((acc, day) => acc + day.workouts.length, 0) || 0);
	let completedWorkouts = $derived(plan?.days.reduce((acc, day) => acc + day.workouts.filter(w => w.completed).length, 0) || 0);
	
	let totalMeals = $derived(plan?.days.reduce((acc, day) => acc + day.meals.length, 0) || 0);
	let loggedMeals = $derived(plan?.days.reduce((acc, day) => acc + day.meals.filter(m => m.logged).length, 0) || 0);

	let totalTasks = $derived(totalWorkouts + totalMeals);
	let completedTasks = $derived(completedWorkouts + loggedMeals);
	let overallProgress = $derived(totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0);
</script>

<div class="max-w-6xl mx-auto space-y-10 pb-12">
	<header class="space-y-2">
		<h1 class="text-4xl font-bold tracking-tight text-foreground">Your Statistics</h1>
		<p class="text-muted-foreground">Deep dive into your journey's data and trends.</p>
	</header>

	{#if !plan}
		<Card.Root class="bg-secondary/10 border-dashed border-2">
			<Card.Content class="p-12 flex flex-col items-center text-center space-y-4">
				<Calendar class="h-12 w-12 text-muted-foreground" />
				<div class="space-y-1">
					<h3 class="text-xl font-semibold">No plan found</h3>
					<p class="text-muted-foreground">Generate a plan on the dashboard to see your statistics.</p>
				</div>
				<a href="/" class="text-primary font-medium hover:underline">Go to Dashboard</a>
			</Card.Content>
		</Card.Root>
	{:else}
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			<Card.Root class="bg-primary text-primary-foreground shadow-lg">
				<Card.Content class="p-6 flex flex-col items-center text-center space-y-2">
					<Award class="h-8 w-8 mb-2" />
					<span class="text-4xl font-black">{overallProgress}%</span>
					<span class="text-sm font-bold uppercase tracking-wider opacity-80">Overall Completion</span>
				</Card.Content>
			</Card.Root>

			<Card.Root>
				<Card.Content class="p-6 flex flex-col items-center text-center space-y-2">
					<TrendingUp class="h-8 w-8 text-primary mb-2" />
					<span class="text-4xl font-black">{avgCalories}</span>
					<span class="text-sm font-bold uppercase tracking-wider text-muted-foreground">Avg. Daily Calories</span>
				</Card.Content>
			</Card.Root>

			<Card.Root>
				<Card.Content class="p-6 flex flex-col items-center text-center space-y-2">
					<Calendar class="h-8 w-8 text-primary mb-2" />
					<span class="text-4xl font-black">{completedWorkouts}/{totalWorkouts}</span>
					<span class="text-sm font-bold uppercase tracking-wider text-muted-foreground">Workouts Finished</span>
				</Card.Content>
			</Card.Root>
		</div>

		<section class="space-y-6">
			<div class="flex items-center justify-between">
				<h2 class="text-2xl font-bold">Daily Breakdown</h2>
				<span class="text-sm text-muted-foreground">View nutrition targets per day</span>
			</div>
			
			<div class="space-y-8">
				{#each plan.days as day, i}
					<div class="space-y-3">
						<div class="flex items-center gap-3">
							<div class="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
								{i + 1}
							</div>
							<h3 class="font-bold text-lg">{day.day}, {day.date}</h3>
						</div>
						<StatsView dayData={day} />
					</div>
				{/each}
			</div>
		</section>
	{/if}
</div>
