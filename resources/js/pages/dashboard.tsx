import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';

export default function Dashboard() {
    return (
        <>
            <Head title="Mission" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div >Mission : Fool's Mate - Steigende Handlung</div>
                <div>
                    Date/Time : {new Date().toLocaleString('en-US', { timeZone: 'UTC' })}
                    <div><i>local time: {new Date().toLocaleString('en-US')} </i></div>
                </div>
                <div>game information</div>
                <div>Type : Defend</div>
                <div>where : Melania</div>
                <div>when : 18 December 2018</div>
                <div>who : John Doe vs Melania Army</div>
                <div>background : This is a simple defensive mission where the player must protect a key location from enemy attacks.</div>
                <div>objective : Protect the key location from enemy attacks.</div>
                <div>
                    <div>Teams</div>
                    <ul>
                        <li>John Doe</li>
                        <li> Melania Army</li>
                    </ul>
                    <ul>
                        <li>John Doe</li>
                        <li> Melania Army</li>
                    </ul>

                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
