import React, { useEffect, useState } from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import { subYears } from 'date-fns';

export default function LeetcodeHeatmap({ username }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://alfa-leetcode-api.onrender.com/${username}/calendar`)
            .then(res => res.json())
            .then(response => {
                if (response.submissionCalendar) {
                    const calendarData = JSON.parse(response.submissionCalendar);
                    // Format: { "unix_timestamp": count }
                    const parsedData = Object.keys(calendarData).map(timestamp => {
                        return {
                            date: new Date(parseInt(timestamp) * 1000),
                            count: calendarData[timestamp]
                        };
                    });
                    setData(parsedData);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching Leetcode data:", error);
                setLoading(false);
            });
    }, [username]);

    const today = new Date();

    return (
        <div className="w-full">
            {loading ? (
                <div className="text-sm font-mono text-muted-foreground animate-pulse py-8">
                    Fetching LeetCode data for {username}...
                </div>
            ) : (
                <div className="w-full overflow-x-auto pb-2">
                    <div className="min-w-[700px]">
                        <CalendarHeatmap
                            startDate={subYears(today, 1)}
                            endDate={today}
                            values={data}
                            classForValue={(value) => {
                                if (!value || value.count === 0) {
                                    return 'color-empty';
                                }
                                const count = Math.min(value.count, 4);
                                return `color-scale-${count}`;
                            }}
                            showWeekdayLabels={true}
                            tooltipDataAttrs={(value) => {
                                return {
                                    'data-tooltip': `${value.date ? value.date.toISOString().slice(0, 10) : ''} | ${value.count || 0
                                        } submissions`,
                                };
                            }}
                        />
                    </div>
                    <div className="mt-4 flex items-center justify-end text-xs font-mono gap-1.5 text-muted-foreground">
                        <span>Less</span>
                        <svg width="10" height="10"><rect width="10" height="10" className="color-empty" rx="2"></rect></svg>
                        <svg width="10" height="10"><rect width="10" height="10" className="color-scale-1" rx="2"></rect></svg>
                        <svg width="10" height="10"><rect width="10" height="10" className="color-scale-2" rx="2"></rect></svg>
                        <svg width="10" height="10"><rect width="10" height="10" className="color-scale-3" rx="2"></rect></svg>
                        <svg width="10" height="10"><rect width="10" height="10" className="color-scale-4" rx="2"></rect></svg>
                        <span>More</span>
                    </div>
                </div>
            )}
        </div>
    );
}
