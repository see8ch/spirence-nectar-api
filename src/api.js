import { API_CONFIG } from './config.js';

async function getSeminarsOnly(username, appPassword) {
    const auth = 'Basic ' + btoa(`${username}:${appPassword}`);
    const endpoints = API_CONFIG.getEndpoints();
    
    try {
        const seminarsEndpoint = endpoints.seminars;
        // console.log('Fetching seminars from Nectar API:', seminarsEndpoint);
        
        const seminarsRes = await fetch(seminarsEndpoint, {
            headers: {
                'Authorization': auth,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
        
        if (!seminarsRes.ok) {
            throw new Error(`Error fetching seminars: ${seminarsRes.status} ${seminarsRes.statusText}`);
        }
        
        const seminars = await seminarsRes.json();
        // console.log(`Fetched ${seminars.length} seminars from clean API`);
        return seminars;

    } catch (error) {
        console.error('Error in getSeminarsOnly:', error);
        throw error;
    }
}

async function getCoursesOnly(username, appPassword) {
    const auth = 'Basic ' + btoa(`${username}:${appPassword}`);
    const endpoints = API_CONFIG.getEndpoints();
    
    try {
        const coursesEndpoint = endpoints.courses;
        // console.log('Fetching courses from Nectar API:', coursesEndpoint);
        
        const coursesRes = await fetch(coursesEndpoint, {
            headers: {
                'Authorization': auth,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
        
        if (!coursesRes.ok) {
            throw new Error(`Error fetching courses: ${coursesRes.status} ${coursesRes.statusText}`);
        }
        
        const courses = await coursesRes.json();
        // console.log(`Fetched ${courses.length} courses from clean API`);
        return courses;

    } catch (error) {
        console.error('Error in getCoursesOnly:', error);
        throw error;
    }
}

async function getSpirenceContent(username, appPassword, type, id) {
    const auth = 'Basic ' + btoa(`${username}:${appPassword}`);
    const endpoints = API_CONFIG.getEndpoints();
    
    try {
        if (!id) {
            if (type === 'course') {
                const coursesEndpoint = endpoints.courses;
                // console.log('Fetching courses from Nectar API:', coursesEndpoint);
                
                const coursesRes = await fetch(coursesEndpoint, {
                    headers: {
                        'Authorization': auth,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                });
                
                if (!coursesRes.ok) {
                    throw new Error(`Error fetching courses: ${coursesRes.status} ${coursesRes.statusText}`);
                }
                
                const courses = await coursesRes.json();
                // console.log(`Fetched ${courses.length} courses from Nectar API`);
                
                const fullCourses = [];
                for (const course of courses) {
                    try {
                        const courseDetail = await getSpirenceContent(username, appPassword, 'course', course.id);
                        fullCourses.push(courseDetail);
                    } catch (error) {
                        console.warn(`Failed to fetch details for course ${course.id}:`, error);
                        fullCourses.push({
                            ...course,
                            sessions: [] 
                        });
                    }
                }
                return fullCourses;
            } else if (type === 'seminar') {
                const seminarsEndpoint = endpoints.seminars;
                // console.log('Fetching seminars from Nectar API:', seminarsEndpoint);
                
                const seminarsRes = await fetch(seminarsEndpoint, {
                    headers: {
                        'Authorization': auth,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                });
                
                if (!seminarsRes.ok) {
                    throw new Error(`Error fetching seminars: ${seminarsRes.status} ${seminarsRes.statusText}`);
                }
                
                const seminars = await seminarsRes.json();
                // console.log(`Fetched ${seminars.length} seminars from Nectar API`);
                
                const fullSeminars = [];
                for (const seminar of seminars) {
                    try {
                        const seminarDetail = await getSpirenceContent(username, appPassword, 'seminar', seminar.id);
                        fullSeminars.push(seminarDetail);
                    } catch (error) {
                        console.warn(`Failed to fetch details for seminar ${seminar.id}:`, error);
                        fullSeminars.push({
                            ...seminar,
                            sessions: [] 
                        });
                    }
                }
                return fullSeminars;
            } else if (type === 'session') {
                throw new Error('Fetching all sessions is not supported. Please provide a session id.');
            }
        }
        
        if (id) {
            if (type === 'course') {
                const courseEndpoint = endpoints.course(id);
                // console.log('Fetching course from Nectar API:', courseEndpoint);
                
                const courseRes = await fetch(courseEndpoint, {
                    headers: {
                        'Authorization': auth,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                });
                
                if (!courseRes.ok) {
                    throw new Error(`Error fetching course ${id}: ${courseRes.status} ${courseRes.statusText}`);
                }
                
                const course = await courseRes.json();
                // console.log(`Fetched course ${id} from Nectar API`);
                return course;
                
            } else if (type === 'seminar') {
                const seminarEndpoint = endpoints.seminar(id);
                // console.log('Fetching seminar from Nectar API:', seminarEndpoint);
                
                const seminarRes = await fetch(seminarEndpoint, {
                    headers: {
                        'Authorization': auth,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                });
                
                if (!seminarRes.ok) {
                    throw new Error(`Error fetching seminar ${id}: ${seminarRes.status} ${seminarRes.statusText}`);
                }
                
                const seminar = await seminarRes.json();
                // console.log(`Fetched seminar ${id} from Nectar API`);
                return seminar;
                
            } else if (type === 'session') {
                const sessionEndpoint = endpoints.session(id);
                // console.log('Fetching session from Nectar API:', sessionEndpoint);
                
                const sessionRes = await fetch(sessionEndpoint, {
                    headers: {
                        'Authorization': auth,
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                });
                
                if (!sessionRes.ok) {
                    throw new Error(`Error fetching session ${id}: ${sessionRes.status} ${sessionRes.statusText}`);
                }
                
                const session = await sessionRes.json();
                // console.log(`Fetched session ${id} from Nectar API`);
                return session;
            }
        }
    } catch (error) {
        console.error('Error in getSpirenceContent:', error);
        throw error;
    }
}

async function searchSpirenceContent(username, appPassword, query, options = {}) {
    const auth = 'Basic ' + btoa(`${username}:${appPassword}`);
    const endpoints = API_CONFIG.getEndpoints();
    
    try {
        if (!query || query.trim() === '') {
            throw new Error('Search query is required');
        }
        
        // Build query parameters
        const params = new URLSearchParams();
        params.append('q', query.trim());
        
        // Add optional parameters
        if (options.types) {
            params.append('types', options.types);
        }
        if (options.fields) {
            params.append('fields', options.fields);
        }
        if (options.limit) {
            params.append('limit', options.limit);
        }
        
        const searchEndpoint = `${endpoints.search}?${params.toString()}`;
        // console.log('Searching content from Nectar API:', searchEndpoint);
        
        const searchRes = await fetch(searchEndpoint, {
            headers: {
                'Authorization': auth,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
        
        if (!searchRes.ok) {
            throw new Error(`Error searching content: ${searchRes.status} ${searchRes.statusText}`);
        }
        
        const searchResults = await searchRes.json();
        // console.log(`Found ${searchResults.total} results for query: ${query}`);
        return searchResults;

    } catch (error) {
        console.error('Error in searchSpirenceContent:', error);
        throw error;
    }
}

export { getSpirenceContent, getCoursesOnly, getSeminarsOnly, searchSpirenceContent };