export default function DynamicDashboard() {
    new Date().toLocaleDateString()
    const userName = "Jake";
    const premiumMember = false;
    const tasksList = [
        { taskName: "Breathe", completed: true },
        { taskName: "Visit Grandma", completed: true },
        { taskName: "Walk the Dog", completed: false },
        { taskName: "Do the Dishes", completed: true },
    ];

    function Greeting() {
        return `Hello, ${userName}!`;
    }

    return (    
        <div>
            
            <div>
                <h1>{Greeting()}</h1>
                {!premiumMember ? (
                    <p>Upgrade to premium to enjoy exclusive features!</p>
                ) : (
                    <p>Thank you for being a premium member!</p>
                )}
                <ul>
                    {tasksList.map((task, name) => (
                        <li key={i} style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>
                            {task.taskName} {task.completed ? '✅' : '❌'}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

