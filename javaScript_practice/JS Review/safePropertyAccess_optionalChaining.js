const obj = {user: {profile: {name: "Alice"}}}
const obj2 = {user: {}}
path = "user.profile.name"

console.log(obj.user?.profile?.name ?? "Property not found");
console.log(obj2.user?.profile?.name ?? "Property not found");

