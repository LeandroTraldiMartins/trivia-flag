// src/services/api.js
// Function to fetch countries data for the trivia game

export async function getCountries(count = 10) {
  // Fetch all countries with only name and flags fields
  let response, data;
  try {
    response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags')
    if (!response.ok) throw new Error('Failed to fetch countries')
    data = await response.json()
  } catch (error) {
    console.error('API error:', error)
    return []
  }
  // Map to only needed fields: name and flag
  const mapped = data.map(country => ({
    name: country.name.common,
    flag: country.flags.svg
  }))
  // Shuffle and pick 'count' countries
  return mapped.sort(() => Math.random() - 0.5).slice(0, count)
}
