<script lang="ts">
	import DailyLog from "$lib/components/DailyLog.svelte";
	import MealCards from "$lib/components/MealCards.svelte";
	import WaterTracker from "$lib/components/WaterTracker.svelte";
	import WeeklyPreview from "$lib/components/WeeklyPreview.svelte";
	import OnboardingForm from "$lib/components/OnboardingForm.svelte";
	import { Leaf } from "@lucide/svelte";

	let hasPlan = $state(false);
	let userName = $state("Andi");

	let activities = $state([
		{ id: 1, text: "Morning Yoga (15 mins)", completed: false },
		{ id: 2, text: "Log Breakfast", completed: true },
		{ id: 3, text: "Drink 1L of water", completed: false },
		{ id: 4, text: "Evening walk", completed: false }
	]);

	let completedCount = $derived(activities.filter(a => a.completed).length);
	let progressPercent = $derived(Math.round((completedCount / activities.length) * 100));

	const today = new Intl.DateTimeFormat('en-US', { 
		weekday: 'long', 
		month: 'long', 
		day: 'numeric' 
	}).format(new Date());

	function completeOnboarding(name: string) {
		if (name) userName = name;
		hasPlan = true;
	}
</script>

<div class="max-w-6xl mx-auto space-y-10 pb-12">
	{#if !hasPlan}
		<OnboardingForm onComplete={completeOnboarding} />
	{:else}
		<header class="flex flex-col md:flex-row md:items-end justify-between gap-4">
			<div class="space-y-1">
				<div class="flex items-center gap-2 text-primary font-semibold">
					<Leaf class="h-5 w-5" />
					<span>Your Wellness Journey</span>
				</div>
				<h1 class="text-4xl font-bold tracking-tight text-foreground">Welcome back, {userName}</h1>
				<p class="text-muted-foreground">{today}</p>
			</div>
			<div class="bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20">
				<span class="text-sm font-medium text-primary">Daily Progress: {progressPercent}%</span>
			</div>
		</header>

		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			<div class="lg:col-span-2 space-y-8">
				<section>
					<DailyLog {activities} />
				</section>
				
				<section class="space-y-4">
					<h2 class="text-2xl font-semibold px-1">Today's Meals</h2>
					<MealCards />
				</section>
			</div>

			<div class="space-y-8">
				<section>
					<WaterTracker />
				</section>
				
				<section class="bg-secondary/20 p-6 rounded-3xl border border-secondary/30">
					<h3 class="font-bold text-lg mb-2">Nutritional Insight</h3>
					<p class="text-sm text-muted-foreground leading-relaxed">
						Increasing your water intake by just 2 glasses today can help improve your metabolic rate and focus.
					</p>
				</section>
			</div>
		</div>

		<hr class="border-border/50" />

		<section>
			<WeeklyPreview />
		</section>
	{/if}
</div>
