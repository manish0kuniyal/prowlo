📄 Pages you should create (important)

You don’t need anything fancy — just basic, clear pages:

1. Privacy Policy (/privacy)

Include:

what data you collect (even if minimal)
analytics usage
cookies (or “no cookies” if true)
how users can contact you
2. Terms of Service (/terms)

Include:

users use at their own risk
you can change or stop the service
no guarantees (uptime, accuracy, etc.)
limitation of liability
3. Cookies Policy (/cookies)

Even if you say “no cookies”:

state it clearly
mention third-party services if any


You get referrer once per page load,
but for your product you should capture it once per user session and store it


referrer
utm params
current URL
timestamp
user agent
anonymous session ID 

 100 users click 100 tiems an ddo 100 events tha tincreae teh request made to backend and databse how to tackle thios

 User does something
      ↓
Create an event
      ↓
Put event in local buffer
      ↓
Buffer reaches 10 events
      ↓
Send ONE HTTP request
      ↓
FastAPI

Suppose a user creates a script and gets an ID.

Later they delete that script.

Then someone still has the old embed snippet on their website.

What should happen when that old script sends events?

You don't necessarily need to solve that today, but this is why I'd want you to think about fields such as:

- everytiome i creat genrate script it just hand s over a new script avoid that
- store teh fetched datad for the scripts
- Setting	Starting point
Batch size	20–50 events
Maximum waiting time	5–10 seconds
Maximum payload	Set a reasonable byte limit, such as 128 KB
Page exit	Attempt a final flush
Failed request	Retain the batch and retry with backoff


decide what is useful for analytics.
Event	Recommended approach
Page view	Record when a page is viewed
Click	Record meaningful clicks, not every low-value interaction
Scroll	Record milestones such as 25%, 50%, 75%, and 100%
Session activity	Use a periodic heartbeat only if needed to estimate active time
Time on page	Measure active duration carefully; don't rely only on a page-exit event
Custom events	Allow websites to explicitly send events they care about