const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];
const fullNames = users.map(user => `${user.firstName} ${user.lastName}`);
const membershipStatus = users.map(user => {
	if(user.points >= 100) {
		return 'premium member';
	} else {
		return 'standard member';
	}
});
console.log(`Full Names: ${fullNames}`);
console.log(`Membership Status: ${membershipStatus}`);