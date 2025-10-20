# Spirence Nectar API

**Powering Prevention Through Insight and Connection**

The Nectar API is the foundation of Spirence's prevention ecosystem — a simple, secure way for partners to integrate Spirence's evidence-based mental health, resilience, and well-being resources directly into their platforms.

Just as nectar sustains life, the Nectar API fuels connection, awareness, and care — helping organizations deliver the right support at the right time. From self-assessments and courses to personalized content and usage analytics, Nectar makes proactive mental health accessible and scalable.

## Quick Start

Use simple HTTP requests to our REST API endpoints. No SDKs or complex wrappers required.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure credentials:**
   ```bash
   cp src/config.credentials.template.js src/config.credentials.js
   ```
   
   Then edit `src/config.credentials.js` with your actual API credentials:
   ```javascript
   export const API_USER = 'your-username';
   export const API_PASSWORD = 'your-application-password';
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

## Authentication

### Credential Requirements

You need WordPress credentials with appropriate permissions:
- **Username:** Your assigned API username
- **Application Password:** WordPress application password for API access
- **Active Subscription:** Must be set to `true` in your user profile

### HTTP Basic Authentication

All requests use HTTP Basic Authentication:

```javascript
const auth = 'Basic ' + btoa('username:password');

const response = await fetch('https://app.spirencewellness.com/nectar/courses', {
  method: 'GET',
  headers: {
    'Authorization': auth,
    'Content-Type': 'application/json'
  }
});
```

> **Note:** Some hosting environments may normalize header names to lowercase. If you encounter 403 errors with valid credentials, this is likely due to case-sensitive header handling on the server side.

## API Endpoints

All endpoints automatically filter content based on your user permissions and return only data you have access to.

**Base URL:** `https://app.spirencewellness.com/nectar/`

### Available Endpoints

#### Get All Courses
**GET** `/courses` - Returns all courses you have access to.

```javascript
const response = await fetch('https://app.spirencewellness.com/nectar/courses', {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

const courses = await response.json();
```

#### Get Specific Course
**GET** `/course/{id}` - Returns a specific course with all session details. Audio/video content filtered based on your permissions.

```javascript
const response = await fetch('https://app.spirencewellness.com/nectar/course/123', {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

const course = await response.json();
```

#### Get Specific Session
**GET** `/session/{id}` - Returns a specific session with audio/video content filtered based on your permissions.

```javascript
const response = await fetch('https://app.spirencewellness.com/nectar/session/12345', {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

const session = await response.json();
```

#### Get All Seminars
**GET** `/seminars` - Returns all seminars you have access to. Automatically excludes seminars with future dates.

```javascript
const response = await fetch('https://app.spirencewellness.com/nectar/seminars', {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

const seminars = await response.json();
```

#### Get Specific Seminar
**GET** `/seminar/{id}` - Returns a specific seminar with audio/video content filtered based on your permissions.

```javascript
const response = await fetch('https://app.spirencewellness.com/nectar/seminar/8020', {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

const seminar = await response.json();
```

#### Search Content
**GET** `/search` - Search across courses, seminars, and sessions. Returns unified search results with content type identification.

**Query Parameters:**
- `q` or `query` (required): Search query string
- `types` (optional): Comma-separated list of content types to search (`courses`, `seminars`, `sessions`). Default: `courses,seminars,sessions`
- `fields` (optional): Comma-separated list of fields to search (`title`, `description`, `subtitle`). Default: `title,description`
- `limit` (optional): Maximum number of results (1-100). Default: 50

```javascript
// Basic search
const response = await fetch('https://app.spirencewellness.com/nectar/search?q=mindfulness', {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

// Advanced search with options
const searchUrl = new URL('https://app.spirencewellness.com/nectar/search');
searchUrl.searchParams.append('q', 'stress management');
searchUrl.searchParams.append('types', 'courses,seminars');
searchUrl.searchParams.append('fields', 'title,description');
searchUrl.searchParams.append('limit', '20');

const response = await fetch(searchUrl, {
  method: 'GET',
  headers: {
    'Authorization': 'Basic ' + btoa('username:password'),
    'Content-Type': 'application/json'
  }
});

const searchResults = await response.json();
```

## Response Format

### Course List Response

**GET** `/courses` returns an array of course objects:

```json
[
  {
    "id": 123,
    "title": "Beyond Compulsion",
    "subtitle": "Understanding Behavioral Addictions",
    "description": "A comprehensive exploration of behavioral addictions...",
    "category": ["addiction", "recovery"],
    "pathway": ["behavioral-health"],
    "thumbnail": "https://example.com/thumbnail.jpg",
    "contributor": {
      "name": "Dr. Sarah Johnson",
      "credentials": "PhD, LCSW",
      "display": "Dr. Sarah Johnson | PhD, LCSW"
    },
    "publishDate": "2025-08-04T12:14:57-04:00",
    "sessions": [12345, 12346, 12347, 12348, 12349]
  }
]
```

### Single Course Response

**GET** `/course/{id}` returns a course object with all sessions:

```json
{
  "id": 123,
  "title": "Beyond Compulsion",
  "subtitle": "Understanding Behavioral Addictions", 
  "description": "Get a deeper understanding of behavioral addictions—like gambling, internet use, or sex—and the underlying reasons behind them...",
  "category": ["addiction", "recovery", "trauma"],
  "pathway": ["behavioral-health"],
  "thumbnail": "https://example.com/thumbnail.jpg",
  "contributor": {
    "name": "Dr. Sarah Johnson",
    "credentials": "PhD, LCSW",
    "display": "Dr. Sarah Johnson | PhD, LCSW"
  },
  "sessions": [
    {
      "id": 12345,
      "title": "Introduction to Behavioral Addictions",
      "description": "Practical approaches to recovery...",
      "audio": "https://example.com/audio.mp3",
      "vimeoId": "https://vimeo.com/123456790",
      "category": ["strategies"],
      "thumbnail": "https://example.com/session-thumb.jpg",
      "contributor": [
        {
          "name": "Dr. Sarah Johnson",
          "credentials": "PhD, LCSW", 
          "display": "Dr. Sarah Johnson | PhD, LCSW"
        }
      ]
    }
  ]
}
```

### Single Session Response

**GET** `/session/{id}` returns a session wrapped in a course-like structure:

```json
{
  "id": 12345,
  "title": "Introduction to Behavioral Addictions",
  "subtitle": "",
  "description": "",
  "sessions": [
    {
      "id": 12345,
      "title": "Introduction to Behavioral Addictions",
      "description": "Practical approaches to recovery...",
      "audio": "https://example.com/audio2.mp3",
      "vimeoId": "https://vimeo.com/123456790",
      "category": ["strategies"],
      "thumbnail": "https://example.com/session-thumb2.jpg",
      "contributor": [
        {
          "name": "Dr. Sarah Johnson",
          "credentials": "PhD, LCSW", 
          "display": "Dr. Sarah Johnson | PhD, LCSW"
        }
      ]
    }
  ]
}
```

### Seminar List Response

**GET** `/seminars` returns an array of seminar objects:

```json
[
  {
    "id": 8020,
    "title": "ADHD at Work: Rethinking Performance and Cognitive Fit",
    "subtitle": "Exploring workplace neurodiversity",
    "description": "What if ADHD isn't a deficit—but a different way of thinking? This seminar takes a fresh look at ADHD in the workplace...",
    "category": ["leadership", "relationships", "work"],
    "pathway": [],
    "thumbnail": "https://example.com/seminar-thumbnail.jpg",
    "publishDate": "2025-07-07T00:00:00-04:00",
    "date": "2025-07-07 00:00:00",
    "contributor": {
      "name": "Dr. Jane Smith",
      "credentials": "PhD, Licensed Psychologist",
      "display": "Dr. Jane Smith | PhD, Licensed Psychologist"
    }
  }
]
```

### Single Seminar Response

**GET** `/seminar/{id}` returns a seminar object:

```json
{
  "id": 8020,
  "title": "ADHD at Work: Rethinking Performance and Cognitive Fit",
  "description": "What if ADHD isn't a deficit—but a different way of thinking? This seminar takes a fresh look at ADHD in the workplace...",
  "category": ["leadership", "relationships", "work"],
  "pathway": [],
  "thumbnail": "https://example.com/seminar-thumbnail.jpg",
  "date": "2025-07-07 00:00:00",
  "contributor": {
    "name": "Dr. Jane Smith",
    "credentials": "PhD, Licensed Psychologist",
    "display": "Dr. Jane Smith | PhD, Licensed Psychologist"
  },
  "audio": "https://example.com/seminar-audio.mp3",
  "vimeoId": "1095087916?h=ceba0b27ed"
}
```

### Search Response

**GET** `/search` returns a search results object with metadata and an array of results:

```json
{
  "query": "mindfulness",
  "total": 3,
  "results": [
    {
      "type": "course",
      "id": 123,
      "title": "Mindfulness for Stress Relief",
      "subtitle": "A comprehensive guide to mindfulness practice",
      "description": "Learn practical mindfulness techniques to manage stress and improve well-being...",
      "category": ["mindfulness", "stress"],
      "pathway": ["mental-health"],
      "thumbnail": "https://example.com/course-thumbnail.jpg",
      "publishDate": "2025-01-15T10:00:00-05:00",
      "sessions": [456, 457, 458],
      "contributor": {
        "name": "Dr. John Doe",
        "credentials": "PhD, LMFT",
        "display": "Dr. John Doe | PhD, LMFT"
      }
    },
    {
      "type": "seminar",
      "id": 789,
      "title": "Mindful Leadership in Crisis",
      "subtitle": "Leading with awareness and compassion",
      "description": "Explore how mindful leadership principles can guide teams through challenging times...",
      "category": ["leadership", "mindfulness"],
      "pathway": ["leadership"],
      "thumbnail": "https://example.com/seminar-thumbnail.jpg",
      "publishDate": "2025-02-10T14:00:00-05:00",
      "date": "2025-02-10 14:00:00",
      "contributor": [
        {
          "name": "Dr. Sarah Wilson",
          "credentials": "PhD",
          "display": "Dr. Sarah Wilson | PhD"
        }
      ]
    },
    {
      "type": "session",
      "id": 456,
      "title": "Basic Mindfulness Meditation",
      "subtitle": "",
      "description": "Introduction to mindfulness meditation practices...",
      "category": ["meditation"],
      "thumbnail": "https://example.com/session-thumbnail.jpg",
      "publishDate": "2025-01-15T10:00:00-05:00",
      "parentCourse": 123,
      "contributor": [
        {
          "name": "Dr. John Doe",
          "credentials": "PhD, LMFT",
          "display": "Dr. John Doe | PhD, LMFT"
        }
      ]
    }
  ]
}
```

> **Session Discovery:** The course list includes session IDs so you can either:
> - Call `/course/{id}` to get the full course with all session details
> - Call `/session/{sessionId}` to get individual session content

> **Automatic Filtering:** Audio and video URLs are automatically filtered based on your permissions. If you don't have access to audio/video content, those fields will be empty strings.

## Integration Examples

### Basic Course List (JavaScript)

```javascript
// Fetch all courses
const username = 'username';
const password = 'password';
const credentials = btoa(`${username}:${password}`);

fetch('https://app.spirencewellness.com/nectar/courses', {
  method: 'GET',
  headers: {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(courses => {
  console.log('Courses:', courses);
});
```

### Fetch Single Course (Python)

```python
import requests
import base64

username = 'username'
password = 'password'
credentials = base64.b64encode(f"{username}:{password}".encode()).decode()

response = requests.get(
    'https://app.spirencewellness.com/nectar/course/123',
    headers={
        'Authorization': f'Basic {credentials}',
        'Content-Type': 'application/json'
    }
)

if response.status_code == 200:
    course = response.json()
    print(f"Course: {course['title']}")
    for session in course['sessions']:
        print(f"  - {session['title']}")
        if session['audio']:
            print(f"    Audio: {session['audio']}")
        if session['vimeoId']:
            print(f"    Video: {session['vimeoId']}")
else:
    print(f"Error: {response.status_code}")
```

### Fetch Seminars (JavaScript)

```javascript
// Fetch all seminars
const username = 'username';
const password = 'password';
const credentials = btoa(`${username}:${password}`);

fetch('https://app.spirencewellness.com/nectar/seminars', {
  method: 'GET',
  headers: {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(seminars => {
  console.log('Seminars:', seminars);
});
```

### Search Content (JavaScript)

```javascript
// Search for content
const username = 'username';
const password = 'password';
const credentials = btoa(`${username}:${password}`);

// Basic search
fetch('https://app.spirencewellness.com/nectar/search?q=mindfulness', {
  method: 'GET',
  headers: {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(searchResults => {
  console.log(`Found ${searchResults.total} results for "${searchResults.query}"`);
  searchResults.results.forEach(result => {
    console.log(`${result.type}: ${result.title}`);
  });
});

// Advanced search with parameters
const searchParams = new URLSearchParams({
  q: 'stress management',
  types: 'courses,seminars',
  fields: 'title,description',
  limit: '10'
});

fetch(`https://app.spirencewellness.com/nectar/search?${searchParams}`, {
  method: 'GET',
  headers: {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(searchResults => {
  console.log('Advanced search results:', searchResults);
});
```
  seminars.forEach(seminar => {
    console.log(`- ${seminar.title}`);
    if (seminar.date) {
      console.log(`  Date: ${seminar.date}`);
    }
  });
});
```

### cURL Examples

```bash
# Get all courses
curl -X GET "https://app.spirencewellness.com/nectar/courses" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"

# Get specific course
curl -X GET "https://app.spirencewellness.com/nectar/course/479" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"

# Get specific session
curl -X GET "https://app.spirencewellness.com/nectar/session/12345" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"

# Get all seminars
curl -X GET "https://app.spirencewellness.com/nectar/seminars" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"

# Get specific seminar
curl -X GET "https://app.spirencewellness.com/nectar/seminar/8020" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"

# Search content
curl -X GET "https://app.spirencewellness.com/nectar/search?q=mindfulness" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"

# Advanced search with parameters
curl -X GET "https://app.spirencewellness.com/nectar/search?q=stress%20management&types=courses,seminars&limit=10" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"
```

### Node.js Backend Integration

```javascript
// Example Express.js endpoint
const express = require('express');
const fetch = require('node-fetch');
const app = express();

// Store credentials securely (use environment variables)
const API_USER = process.env.SPIRENCE_API_USER;
const API_PASSWORD = process.env.SPIRENCE_API_PASSWORD;

app.get('/api/courses', async (req, res) => {
  try {
    const auth = 'Basic ' + Buffer.from(`${API_USER}:${API_PASSWORD}`).toString('base64');
    
    const response = await fetch('https://app.spirencewellness.com/nectar/courses', {
      headers: {
        'Authorization': auth,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const courses = await response.json();
    res.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

## Error Handling

### Common Error Scenarios

- **401 Unauthorized:** Invalid credentials or inactive subscription
- **403 Forbidden:** User doesn't have access to specific course/content, or authentication header issues
- **404 Not Found:** Course or session ID doesn't exist
- **Network Errors:** Connection issues, CORS problems

### Troubleshooting 403 Forbidden Errors

If you're getting 403 errors even with valid credentials, this is often due to **HTTP header case sensitivity** issues when requests pass through CDNs or load balancers.

> **Common Issue:** Some hosting environments (WP Engine, Cloudflare, etc.) normalize HTTP headers to lowercase, but server-side code may expect capitalized headers like `Authorization` instead of `authorization`.

#### Testing Your Headers

Use this cURL command to test if your headers are being received correctly:

```bash
# Test with verbose output to see exact headers sent
curl -v -X GET "https://app.spirencewellness.com/nectar/courses" \
  -H "Authorization: Basic $(echo -n 'username:password' | base64)" \
  -H "Content-Type: application/json"
```

### Recommended Error Handling Pattern

```javascript
async function safeApiCall(apiFunction, ...args) {
  try {
    return await apiFunction(...args);
  } catch (error) {
    // Log the full error for debugging
    console.error('API Error:', error);

    // Handle specific error types
    if (error.message.includes('active subscription')) {
      throw new Error('Your subscription has expired. Please contact support.');
    } else if (error.message.includes('does not have access')) {
      throw new Error('You do not have permission to access this content.');
    } else if (error.message.includes('not found')) {
      throw new Error('The requested content could not be found.');
    } else {
      throw new Error('Unable to load content. Please try again later.');
    }
  }
}

// Usage
try {
  const response = await fetch('https://app.spirencewellness.com/nectar/courses', {
    headers: {
      'Authorization': `Basic ${btoa('username:password')}`,
      'Content-Type': 'application/json'
    }
  });
  const courses = await safeApiCall(() => response.json());
} catch (userFriendlyError) {
  // Display user-friendly error message
  alert(userFriendlyError.message);
}
```

## Content Types

The Nectar API provides access to two main content types:

### Courses
Multi-session educational content with structured learning paths. Each course contains multiple sessions, and users can access individual sessions or the complete course.

### Seminars  
Single-session content focused on specific topics. Seminars are standalone educational sessions without associated sub-sessions. Seminars with future dates are automatically excluded from API responses.

### Key Differences
- **Courses:** Have multiple sessions accessible via `/course/{id}` or individual `/session/{id}` endpoints
- **Seminars:** Single content pieces accessible via `/seminar/{id}` endpoint only
- **Sessions:** Individual components of courses, accessible via `/session/{id}` endpoint
```

## Best Practices

### Performance Optimization

- **Use appropriate endpoints:** Use `/courses` for lists and `/course/{id}` for detailed content
- **Cache API responses:** Store course lists and details locally to reduce API calls
- **Implement pagination:** For large course catalogs, consider implementing pagination
- **Efficient data fetching:** Only request the data you need for each view

### Security

- **Secure credential storage:** Never expose API credentials in client-side code
- **Environment variables:** Use environment variables for credentials in server environments
- **HTTPS only:** Always use HTTPS for API requests
- **Server-side filtering:** All permissions are enforced automatically by the API

### User Experience

- **Loading states:** Show loading indicators during API calls
- **Error feedback:** Provide clear, actionable error messages to users
- **Offline handling:** Consider caching content for offline access
- **Progressive loading:** Load course lists first, then details on demand

## API Endpoint Reference

| Endpoint | Method | Purpose | Returns |
|----------|--------|---------|---------|
| `/courses` | GET | Get all accessible courses with sessions | Array of course objects |
| `/course/{id}` | GET | Get specific course with all sessions | Single course object |
| `/session/{id}` | GET | Get specific session | Session wrapped as course object |
| `/seminars` | GET | Get all accessible seminars (excludes future dates) | Array of seminar objects |
| `/seminar/{id}` | GET | Get specific seminar | Single seminar object |

## Demo and Usage

A demonstration of how to use this API is implemented in `index.html`. The demo includes:

- A dropdown to select from all available courses and seminars
- Dynamic content display for both courses (with sessions) and seminars
- Real-time API integration showing how to fetch and display content
- JSON view toggle to inspect the raw API responses

By selecting content from the dropdown, you can see how the API fetches data and dynamically builds the HTML interface with the course/session/seminar content.

---

*Need Help?* Contact your Spirence representative for technical support, additional API access, or custom integration assistance.

*Last updated: October 2025*