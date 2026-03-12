import React from 'react';
import CalendarHeatmap from 'react-calendar-heatmap';
import { subDays, subYears } from 'date-fns';

const today = new Date();

const generateData = (numDays) => {
    const data = [];
    for (let i = 0; i < numDays; i++) {
        const value = Math.max(0, Math.floor(Math.random() * 8) - 2); // mostly zeros, some up to 5
        data.push({
            date: subDays(today, i),
            count: value
        });
    }
    return data;
};

// Generates an array of fake contribution data for the past year
const randomValues = generateData(365);

export default function HeatmapWidget({ title, data = randomValues, linkText, linkUrl }) {
    return (
        <div className="bg-white border-2 border-ink rounded-lg p-6 shadow-[4px_4px_0_0_#111] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#111] transition-all duration-200">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-mono font-bold text-lg uppercase tracking-wider">{title}</h3>
                {linkText && (
                    <a href={linkUrl} className="text-sm font-mono hover:underline focus:outline-none">
                        {linkText} ↗
                    </a>
                )}
            </div>
            <div className="w-full overflow-x-auto">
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
                                'data-tooltip': `${value.date ? value.date.toISOString().slice(0, 10) : ''} has count: ${value.count
                                    }`,
                            };
                        }}
                    />
                </div>
            </div>
            <div className="mt-4 flex items-center justify-end text-xs font-mono gap-2 text-grey-600">
                <span>Less</span>
                <svg width="12" height="12"><rect width="12" height="12" className="color-empty" rx="2"></rect></svg>
                <svg width="12" height="12"><rect width="12" height="12" className="color-scale-1" rx="2"></rect></svg>
                <svg width="12" height="12"><rect width="12" height="12" className="color-scale-2" rx="2"></rect></svg>
                <svg width="12" height="12"><rect width="12" height="12" className="color-scale-3" rx="2"></rect></svg>
                <svg width="12" height="12"><rect width="12" height="12" className="color-scale-4" rx="2"></rect></svg>
                <span>More</span>
            </div>
        </div>
    );
}
