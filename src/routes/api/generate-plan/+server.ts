import { OPENROUTER_API_KEY } from '$env/static/private';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const profile = await request.json();

		const prompt = `
			Generate a personalized 7-day diet and workout plan for a user with the following profile:
			- Name: ${profile.name}
			- Age: ${profile.age}
			- Current Weight: ${profile.weight}kg
			- Target Weight: ${profile.targetWeight}kg
			- Height: ${profile.height}cm
			- Activity Level: ${profile.activity}
			- Goal: Lose ${Math.abs(profile.weight - profile.targetWeight)}kg in ${profile.duration} weeks
			- Unit Preference: ${profile.unit}
			- Location: ${profile.city}, ${profile.country}
			- Budget: ${profile.budget}

			The plan should be FEASIBLE, REALISTIC, and healthy.
			Tailor the meals to be culturally appropriate for the user's location (${profile.country}) and stick to their ${profile.budget} budget.
			Ensure EACH DAY HAS VARIETY in both meals and workouts to keep the user engaged and provide balanced nutrition/training.
			Avoid repeating the same meal or workout across consecutive days.
			
			Return the response in strict JSON format with the following structure:
			{
				"days": [
					{
						"day": "Mon",
						"date": "April 27",
						"meals": [
							{ "name": "Breakfast", "plan": "Meal description", "logged": false },
							{ "name": "Lunch", "plan": "Meal description", "logged": false },
							{ "name": "Dinner", "plan": "Meal description", "logged": false },
							{ "name": "Snacks", "plan": "Meal description", "logged": false }
						],
						"workouts": [
							{ "id": 1, "text": "Workout task", "completed": false },
							{ "id": 2, "text": "Stretching", "completed": false }
						],
						"waterGoal": 8,
						"waterLogged": 0,
						"calories": 2000,
						"protein": 150,
						"carbs": 200,
						"fat": 65
					}
				]
			}
			Ensure there are exactly 7 days. Respond ONLY with the JSON.
		`;

		const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
			method: "POST",
			headers: {
				"Authorization": `Bearer ${OPENROUTER_API_KEY}`,
				"Content-Type": "application/json",
				"HTTP-Referer": "http://localhost:5173",
				"X-Title": "Diet Plan AI"
			},
			body: JSON.stringify({
				"model": "meta-llama/llama-3.1-70b-instruct",
				"messages": [
					{ "role": "user", "content": prompt }
				],
				"response_format": { "type": "json_object" }
			})
		});

		const data = await response.json();
		
		if (!response.ok) {
			throw new Error(data.error?.message || 'OpenRouter API error');
		}

		const planText = data.choices[0].message.content;
		const plan = JSON.parse(planText);
		
		return json(plan);
	} catch (error: any) {
		console.error('Error generating plan:', error);
		return json({ error: error.message }, { status: 500 });
	}
};
