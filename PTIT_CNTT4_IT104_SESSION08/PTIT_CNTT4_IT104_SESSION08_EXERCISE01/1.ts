enum WeekDays {
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
    Sunday
}
for (let day in WeekDays) {
    if (isNaN(Number(day))) {
        console.log(`${WeekDays[day as keyof typeof WeekDays]} - ${day}`);
    }
}