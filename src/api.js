import { API_CONFIG } from './config.js';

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

export { getSpirenceContent, getCoursesOnly };