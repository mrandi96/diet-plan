<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Button } from "$lib/components/ui/button";
	import { ArrowRight, ArrowLeft, Check, Calculator, Target, Calendar } from "@lucide/svelte";
	import { fade, fly } from "svelte/transition";
	import type { UserProfile } from "$lib/stores/planStore.svelte";

	let { onComplete } = $props<{ onComplete: (profile: UserProfile) => void }>();

	let step = $state(1);
	let data = $state({
		name: "",
		unit: "metric" as "metric" | "imperial",
		weight: 75, // stored in kg
		height: 175, // stored in cm
		age: 28,
		activity: "moderate",
		targetWeight: 70, // stored in kg
		duration: 8,
		country: "",
		city: "",
		budget: "moderate" as "budget" | "moderate" | "premium"
	});

	let countries = $state<string[]>([]);
	let cities = $state<string[]>([]);
	let isLoadingLocations = $state(false);

	let countrySearch = $state("");
	let citySearch = $state("");
	let showCountryList = $state(false);
	let showCityList = $state(false);

	let filteredCountries = $derived(
		countries.filter(c => c.toLowerCase().includes(countrySearch.toLowerCase()))
	);

	let filteredCities = $derived(
		cities.filter(c => c.toLowerCase().includes(citySearch.toLowerCase()))
	);

	$effect(() => {
		fetchCountries();
	});

	async function fetchCountries() {
		try {
			const res = await fetch('https://countriesnow.space/api/v0.1/countries/iso');
			const json = await res.json();
			countries = json.data.map((c: any) => c.name).sort();
		} catch (e) {
			console.error('Failed to fetch countries', e);
		}
	}

	async function fetchCities(country: string) {
		if (!country) return;
		isLoadingLocations = true;
		try {
			const res = await fetch('https://countriesnow.space/api/v0.1/countries/cities', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ country })
			});
			const json = await res.json();
			cities = json.data.sort();
		} catch (e) {
			console.error('Failed to fetch cities', e);
		} finally {
			isLoadingLocations = false;
		}
	}

	function selectCountry(name: string) {
		data.country = name;
		countrySearch = name;
		showCountryList = false;
	}

	function selectCity(name: string) {
		data.city = name;
		citySearch = name;
		showCityList = false;
	}

	$effect(() => {
		if (data.country) {
			fetchCities(data.country);
			data.city = ""; 
			citySearch = "";
		}
	});

	// Conversions
	let weightDisplay = $state(75);
	let heightFt = $state(5);
	let heightIn = $state(9);
	let heightCm = $state(175);
	let targetDisplay = $state(70);

	// Sync displays when data or unit changes
	$effect(() => {
		if (data.unit === "metric") {
			weightDisplay = Math.round(data.weight);
			heightCm = Math.round(data.height);
			targetDisplay = Math.round(data.targetWeight);
		} else {
			weightDisplay = Math.round(data.weight * 2.20462);
			targetDisplay = Math.round(data.targetWeight * 2.20462);
			const totalInches = data.height / 2.54;
			heightFt = Math.floor(totalInches / 12);
			heightIn = Math.round(totalInches % 12);
		}
	});

	function handleNameInput(e: Event) {
		const input = e.target as HTMLInputElement;
		// Remove spaces immediately
		data.name = input.value.replace(/\s/g, '');
	}

	function handleWeightInput(val: number) {
		if (data.unit === "metric") data.weight = val;
		else data.weight = val / 2.20462;
	}

	function handleHeightCmInput(val: number) {
		data.height = val;
	}

	function handleHeightImperialInput() {
		const totalInches = (heightFt * 12) + heightIn;
		data.height = totalInches * 2.54;
	}

	function handleTargetInput(val: number) {
		if (data.unit === "metric") data.targetWeight = val;
		else data.targetWeight = val / 2.20462;
	}

	const activityLevels = [
		{ id: "sedentary", label: "Sedentary", desc: "Little or no exercise" },
		{ id: "light", label: "Lightly Active", desc: "1-3 days / week" },
		{ id: "moderate", label: "Moderately Active", desc: "3-5 days / week" },
		{ id: "active", label: "Very Active", desc: "6-7 days / week" }
	];

	function nextStep() { if (step < 3) step++; }
	function prevStep() { if (step > 1) step--; }

	let weightDiff = $derived(Math.abs(data.weight - data.targetWeight));
	let recommendedWeeksMin = $derived(Math.ceil(weightDiff / 1)); // 1kg/week
	let recommendedWeeksMax = $derived(Math.ceil(weightDiff / 0.5)); // 0.5kg/week
</script>

<div class="max-w-2xl mx-auto py-8">
	<div class="flex items-center justify-between mb-8 px-4">
		{#each [1, 2, 3] as i}
			<div class="flex items-center">
				<div class="w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all {step >= i ? 'bg-primary border-primary text-primary-foreground' : 'border-muted text-muted-foreground'}">
					{#if step > i}
						<Check class="h-5 w-5" />
					{:else}
						{i}
					{/if}
				</div>
				{#if i < 3}
					<div class="w-12 h-0.5 mx-2 {step > i ? 'bg-primary' : 'bg-muted'}"></div>
				{/if}
			</div>
		{/each}
	</div>

	{#if step === 1}
		<div in:fly={{ x: 20, duration: 400 }} class="space-y-6">
			<header class="text-center space-y-2">
				<h2 class="text-3xl font-bold">Welcome!</h2>
				<p class="text-muted-foreground">What should we call you?</p>
			</header>

			<Card.Root class="border-none shadow-md bg-card">
				<Card.Content class="pt-6 space-y-8">
					<div class="flex flex-col sm:flex-row gap-8">
						<div class="flex-1 space-y-4">
							<label for="name" class="text-sm font-semibold">Your Nickname</label>
							<input 
								type="text" 
								id="name" 
								value={data.name}
								oninput={handleNameInput}
								placeholder="Enter nickname..."
								class="w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all"
							/>
						</div>
						<div class="space-y-4">
							<label class="text-sm font-semibold">Preferred Unit</label>
							<div class="flex p-1 bg-muted rounded-xl w-fit">
								<button 
									onclick={() => data.unit = "metric"}
									class="px-4 py-2 rounded-lg text-sm font-medium transition-all {data.unit === 'metric' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}"
								>
									Metric
								</button>
								<button 
									onclick={() => data.unit = "imperial"}
									class="px-4 py-2 rounded-lg text-sm font-medium transition-all {data.unit === 'imperial' ? 'bg-background shadow-sm text-primary' : 'text-muted-foreground'}"
								>
									Imperial
								</button>
							</div>
						</div>
					</div>

					<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
						<div class="space-y-4">
							<label for="weight" class="text-sm font-semibold">Current Weight ({data.unit === 'metric' ? 'kg' : 'lbs'})</label>
							<div class="relative">
								<input 
									type="number" 
									id="weight" 
									value={weightDisplay}
									oninput={(e) => handleWeightInput(Number(e.currentTarget.value))}
									class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-12"
								/>
								<span class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
									{data.unit === 'metric' ? 'kg' : 'lbs'}
								</span>
							</div>
						</div>

						<div class="space-y-4">
							<label class="text-sm font-semibold">Height</label>
							{#if data.unit === 'metric'}
								<div class="relative">
									<input 
										type="number" 
										id="height" 
										value={heightCm}
										oninput={(e) => handleHeightCmInput(Number(e.currentTarget.value))}
										class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-12"
									/>
									<span class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">cm</span>
								</div>
							{:else}
								<div class="flex gap-4">
									<div class="relative flex-1">
										<input 
											type="number" 
											bind:value={heightFt}
											oninput={handleHeightImperialInput}
											class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-8"
										/>
										<span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">ft</span>
									</div>
									<div class="relative flex-1">
										<input 
											type="number" 
											bind:value={heightIn}
											oninput={handleHeightImperialInput}
											class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-8"
										/>
										<span class="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">in</span>
									</div>
								</div>
							{/if}
						</div>

						<div class="space-y-4">
							<label for="age" class="text-sm font-semibold">Age</label>
							<div class="relative">
								<input 
									type="number" 
									id="age" 
									bind:value={data.age} 
									class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-12"
								/>
								<span class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">yrs</span>
							</div>
						</div>
					</div>
				</Card.Content>
				<Card.Footer class="flex justify-end pt-4">
					<Button onclick={nextStep} class="rounded-full px-8">
						Next Step
						<ArrowRight class="ml-2 h-4 w-4" />
					</Button>
				</Card.Footer>
			</Card.Root>
		</div>
	{:else if step === 2}
		<div in:fly={{ x: 20, duration: 400 }} class="space-y-6">
			<header class="text-center space-y-2">
				<h2 class="text-3xl font-bold">Activity & Goals</h2>
				<p class="text-muted-foreground">Tell us about your lifestyle and where you want to be.</p>
			</header>

			<Card.Root class="border-none shadow-md bg-card">
				<Card.Content class="pt-6 space-y-8">
					<div class="space-y-4">
						<label class="text-sm font-semibold">Activity Level</label>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
							{#each activityLevels as level}
								<button 
									onclick={() => data.activity = level.id}
									class="text-left p-4 rounded-2xl border-2 transition-all {data.activity === level.id ? 'border-primary bg-primary/10 text-primary' : 'border-muted hover:border-primary/50 text-foreground'}"
								>
									<p class="font-bold text-sm">{level.label}</p>
									<p class="text-xs text-muted-foreground">{level.desc}</p>
								</button>
							{/each}
						</div>
					</div>

					<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
						<!-- Country Combobox -->
						<div class="space-y-4 relative">
							<label for="country" class="text-sm font-semibold">Country</label>
							<div class="relative">
								<input 
									type="text" 
									id="country" 
									bind:value={countrySearch}
									onfocus={() => showCountryList = true}
									onblur={() => setTimeout(() => showCountryList = false, 200)}
									placeholder="Search country..."
									class="w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all bg-background"
								/>
								{#if showCountryList && filteredCountries.length > 0}
									<div class="absolute z-50 w-full mt-1 max-h-60 overflow-y-auto bg-background border-2 border-muted rounded-xl shadow-lg">
										{#each filteredCountries as country}
											<button 
												class="w-full text-left px-4 py-2 hover:bg-primary/10 transition-colors text-sm"
												onclick={() => selectCountry(country)}
											>
												{country}
											</button>
										{/each}
									</div>
								{/if}
							</div>
						</div>

						<!-- City Combobox -->
						<div class="space-y-4 relative">
							<label for="city" class="text-sm font-semibold">
								City 
								{#if isLoadingLocations}
									<span class="text-[10px] text-primary animate-pulse ml-2">Loading...</span>
								{/if}
							</label>
							<div class="relative">
								<input 
									type="text" 
									id="city" 
									bind:value={citySearch}
									disabled={!data.country || isLoadingLocations}
									onfocus={() => showCityList = true}
									onblur={() => setTimeout(() => showCityList = false, 200)}
									placeholder={!data.country ? "Select country first" : "Search city..."}
									class="w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all bg-background disabled:opacity-50"
								/>
								{#if showCityList && filteredCities.length > 0}
									<div class="absolute z-50 w-full mt-1 max-h-60 overflow-y-auto bg-background border-2 border-muted rounded-xl shadow-lg">
										{#each filteredCities as city}
											<button 
												class="w-full text-left px-4 py-2 hover:bg-primary/10 transition-colors text-sm"
												onclick={() => selectCity(city)}
											>
												{city}
											</button>
										{/each}
									</div>
								{/if}
							</div>
						</div>
					</div>

					<div class="space-y-4">
						<label class="text-sm font-semibold">Meal Budget</label>
						<div class="grid grid-cols-3 gap-3">
							{#each [
								{ id: "budget", label: "Budget", desc: "Cost-effective" },
								{ id: "moderate", label: "Moderate", desc: "Balanced" },
								{ id: "premium", label: "Premium", desc: "High quality" }
							] as b}
								<button 
									onclick={() => data.budget = b.id as any}
									class="text-left p-3 rounded-2xl border-2 transition-all {data.budget === b.id ? 'border-primary bg-primary/10 text-primary' : 'border-muted hover:border-primary/50 text-foreground'}"
								>
									<p class="font-bold text-xs">{b.label}</p>
									<p class="text-[10px] text-muted-foreground">{b.desc}</p>
								</button>
							{/each}
						</div>
					</div>

					<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
						<div class="space-y-4">
							<label for="target" class="text-sm font-semibold">Target Weight ({data.unit === 'metric' ? 'kg' : 'lbs'})</label>
							<div class="relative">
								<input 
									type="number" 
									id="target" 
									value={targetDisplay}
									oninput={(e) => handleTargetInput(Number(e.currentTarget.value))}
									class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-12"
								/>
								<span class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">
									{data.unit === 'metric' ? 'kg' : 'lbs'}
								</span>
							</div>
						</div>

						<div class="space-y-4">
							<label for="duration" class="text-sm font-semibold">Timeline (Weeks)</label>
							<div class="relative">
								<input 
									type="number" 
									id="duration" 
									bind:value={data.duration} 
									class="no-spinner w-full p-3 rounded-xl border-2 border-muted focus:border-primary focus:outline-none transition-all pr-12"
								/>
								<span class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">wks</span>
							</div>
							
							{#if weightDiff > 0}
								<p class="text-[10px] text-muted-foreground bg-secondary/30 p-2 rounded-lg italic">
									💡 Recommended: <span class="font-bold text-primary">{recommendedWeeksMin}-{recommendedWeeksMax} weeks</span> 
									for a healthy, sustainable pace (0.5-1kg/week).
								</p>
							{/if}
						</div>
					</div>
				</Card.Content>
				<Card.Footer class="flex justify-between pt-4">
					<Button variant="ghost" onclick={prevStep}>
						<ArrowLeft class="mr-2 h-4 w-4" />
						Back
					</Button>
					<Button onclick={nextStep} class="rounded-full px-8">
						Generate Plan
						<Calculator class="ml-2 h-4 w-4" />
					</Button>
				</Card.Footer>
			</Card.Root>
		</div>
	{:else}
		<div in:fly={{ x: 20, duration: 400 }} class="space-y-6 text-center">
			<header class="space-y-2">
				<div class="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
					<Check class="h-10 w-10" />
				</div>
				<h2 class="text-3xl font-bold">Your Plan is Ready!</h2>
				<p class="text-muted-foreground">We've calculated a customized path for your {data.unit === 'metric' ? weightDiff.toFixed(1) + 'kg' : Math.round(weightDiff * 2.20462) + 'lbs'} journey.</p>
			</header>

			<Card.Root class="border-none shadow-md bg-primary text-primary-foreground text-left max-w-md mx-auto">
				<Card.Content class="pt-6 space-y-4">
					<div class="flex items-center gap-4">
						<Target class="h-6 w-6 opacity-80" />
						<div>
							<p class="text-xs opacity-70 uppercase font-bold tracking-wider">Goal</p>
							<p class="text-xl font-bold">Reach {targetDisplay} {data.unit === 'metric' ? 'kg' : 'lbs'}</p>
						</div>
					</div>
					<div class="flex items-center gap-4">
						<Calendar class="h-6 w-6 opacity-80" />
						<div>
							<p class="text-xs opacity-70 uppercase font-bold tracking-wider">Timeline</p>
							<p class="text-xl font-bold">{data.duration} Weeks</p>
						</div>
					</div>
					<div class="pt-4 border-t border-white/20">
						<p class="text-sm opacity-90 leading-relaxed italic">
							"Small consistent actions lead to significant changes. You've got this!"
						</p>
					</div>
				</Card.Content>
			</Card.Root>

			<div class="pt-8 space-x-4">
				<Button variant="ghost" onclick={prevStep}>Review Goals</Button>
				<Button onclick={() => onComplete($state.snapshot(data))} size="lg" class="rounded-full px-12 bg-foreground text-background hover:bg-foreground/90">
					Start My Journey
				</Button>
			</div>
		</div>
	{/if}
</div>

<style>
	/* Remove arrows/spinners from number inputs */
	:global(.no-spinner::-webkit-inner-spin-button),
	:global(.no-spinner::-webkit-outer-spin-button) {
		-webkit-appearance: none;
		margin: 0;
	}
	:global(.no-spinner) {
		-moz-appearance: textfield;
		appearance: textfield;
	}
</style>
