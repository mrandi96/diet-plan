<script lang="ts">
	import DailyLog from "$lib/components/DailyLog.svelte";
	import MealCards from "$lib/components/MealCards.svelte";
	import WaterTracker from "$lib/components/WaterTracker.svelte";
	import WeeklyPreview from "$lib/components/WeeklyPreview.svelte";
	import OnboardingForm from "$lib/components/OnboardingForm.svelte";
	import PlanRenewal from "$lib/components/PlanRenewal.svelte";
	import { planStore, type UserProfile } from "$lib/stores/planStore.svelte";
	import { Leaf, Loader2 } from "@lucide/svelte";
	import { Button } from "$lib/components/ui/button";

	let isGenerating = $state(false);

	let daysSinceStart = $derived(
		planStore.startDate 
			? Math.floor((new Date().getTime() - new Date(planStore.startDate).getTime()) / (1000 * 60 * 60 * 24))
			: 0
	);

	let isPlanComplete = $derived(daysSinceStart >= 7);

	let currentDay = $derived(planStore.plan?.days[planStore.currentDayIndex]);
	
	let workouts = $derived(currentDay?.workouts ?? []);
	let meals = $derived(currentDay?.meals ?? []);
	
	let completedWorkouts = $derived(workouts.filter(a => a.completed).length);
	let loggedMeals = $derived(meals.filter(m => m.logged).length);
	
	let totalTasks = $derived(workouts.length + meals.length);
	let completedTasks = $derived(completedWorkouts + loggedMeals);
	
	let progressPercent = $derived(totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0);

	const today = new Intl.DateTimeFormat('en-US', { 
		weekday: 'long', 
		month: 'long', 
		day: 'numeric' 
	}).format(new Date());

	async function completeOnboarding(profile: UserProfile) {
		isGenerating = true;
		try {
			planStore.setProfile(profile);
			const response = await fetch('/api/generate-plan', {
				method: 'POST',
				body: JSON.stringify(profile),
				headers: { 'Content-Type': 'application/json' }
			});
			const plan = await response.json();
			if (plan.error) throw new Error(plan.error);
			planStore.setPlan(plan);
		} catch (error: any) {
			console.error('Failed to generate plan', error);
			alert(`Failed to generate your personalized plan: ${error.message}`);
		} finally {
			isGenerating = false;
		}
	}

	function handleRenew(newWeight: number) {
		if (!planStore.profile) return;
		const updatedProfile = { ...planStore.profile, weight: newWeight };
		planStore.startDate = null; // Reset start date for the new week
		planStore.currentDayIndex = 0;
		completeOnboarding(updatedProfile);
	}
</script>

<div class="max-w-6xl mx-auto space-y-10 pb-12 pt-6 px-4">
	{#if isGenerating}
		<div class="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
			<div class="relative">
				<div class="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse"></div>
				<Loader2 class="h-16 w-16 text-primary animate-spin relative" />
			</div>
			<div class="space-y-2">
				<h2 class="text-3xl font-bold tracking-tight">Crafting your blueprint...</h2>
				<p class="text-muted-foreground max-w-md mx-auto">
					Our AI is balancing your nutrition and activity goals to create a sustainable, high-energy plan just for you.
				</p>
			</div>
		</div>
	{:else if !planStore.plan}
		<OnboardingForm onComplete={completeOnboarding} />
	{:else if isPlanComplete}
		<PlanRenewal 
			plan={planStore.plan} 
			currentWeight={planStore.profile?.weight || 0} 
			onRenew={handleRenew} 
		/>
	{:else}
		<header class="flex flex-col md:flex-row md:items-end justify-between gap-6">
			<div class="space-y-1">
				<div class="flex items-center gap-2 text-primary font-semibold">
					<Leaf class="h-5 w-5" />
					<span>Your Wellness Journey</span>
				</div>
				<h1 class="text-4xl font-bold tracking-tight text-foreground">Welcome back, {planStore.profile?.name}</h1>
				<p class="text-muted-foreground">{today}</p>
			</div>
			<div class="bg-primary/10 px-6 py-3 rounded-2xl border border-primary/20 shadow-sm">
				<div class="flex flex-col items-end">
					<span class="text-xs uppercase tracking-wider font-bold text-primary/70">Daily Progress</span>
					<span class="text-2xl font-black text-primary">{progressPercent}%</span>
				</div>
			</div>
		</header>

		<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
			<div class="lg:col-span-2 space-y-8">
				<section>
					<DailyLog 
						workouts={workouts} 
						onToggle={(id) => planStore.toggleWorkout(planStore.currentDayIndex, id)} 
					/>
				</section>

				<section>
					<WaterTracker 
						goal={currentDay?.waterGoal ?? 8} 
						logged={currentDay?.waterLogged ?? 0} 
						onUpdate={(amount) => planStore.updateWater(planStore.currentDayIndex, amount)} 
					/>
				</section>
				
				<section class="space-y-4">
					<h2 class="text-2xl font-semibold px-1">Today's Meals</h2>
					<MealCards 
						meals={meals} 
						onToggle={(name) => planStore.toggleMeal(planStore.currentDayIndex, name)} 
					/>
				</section>
			</div>

			<div class="space-y-8">
				<section class="bg-secondary/20 p-6 rounded-3xl border border-secondary/30 shadow-inner">
					<h3 class="font-bold text-lg mb-2">Nutritional Insight</h3>
					<p class="text-sm text-muted-foreground leading-relaxed">
						Increasing your water intake by just 2 glasses today can help improve your metabolic rate and focus.
					</p>
					<div class="pt-6 border-t border-secondary/30 mt-6">
						<Button variant="outline" size="sm" class="w-full rounded-xl hover:bg-destructive hover:text-destructive-foreground transition-all" onclick={() => planStore.clear()}>
							Reset My Plan
						</Button>
					</div>
				</section>
			</div>
		</div>

		<hr class="border-border/50" />

		<section>
			<WeeklyPreview 
				plan={planStore.plan} 
				activeIndex={planStore.currentDayIndex} 
				onSelect={(index) => planStore.currentDayIndex = index} 
			/>
		</section>
	{/if}
</div>
