fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        query: 'query { matchedUser(username: "bharadwaj-13") { userCalendar { submissionCalendar } } }'
    })
}).then(r => r.json()).then(data => {
    console.log(data);
}).catch(console.error);
