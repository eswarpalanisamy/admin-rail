import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard';
import { AppShellComponent } from './components/layout/app-shell/app-shell';
import { TopbarComponent } from './components/layout/topbar/topbar';
import { SidebarComponent } from './components/layout/sidebar/sidebar';
import { StatCardComponent } from './components/widgets/stat-card/stat-card';
import { QuickActionCardComponent } from './components/widgets/quick-action-card/quick-action-card';
import { AnalyticsChartComponent } from './components/widgets/analytics-chart/analytics-chart';
import { AccountBalanceCardComponent } from './components/widgets/account-balance-card/account-balance-card';
import { RecentActivityComponent } from './components/widgets/recent-activity/recent-activity';
import { RecentWorkflowRunsComponent } from './components/widgets/recent-workflow-runs/recent-workflow-runs';
import { WorkflowsComponent } from './pages/workflows/workflows';
import { WorkflowCardComponent } from './components/workflows/workflow-card/workflow-card';
import { WorkflowTabsComponent } from './components/workflows/workflow-tabs/workflow-tabs';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';

@NgModule({
  declarations: [
    DashboardComponent,
    AppShellComponent,
    TopbarComponent,
    SidebarComponent,
    StatCardComponent,
    QuickActionCardComponent,
    AnalyticsChartComponent,
    AccountBalanceCardComponent,
    RecentActivityComponent,
    RecentWorkflowRunsComponent,
    WorkflowsComponent,
    WorkflowCardComponent,
    WorkflowTabsComponent
  ],
  providers: [provideCharts(withDefaultRegisterables())],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatCardModule,
    MatGridListModule,
    MatMenuModule,
    MatTabsModule,
    MatInputModule,
    MatProgressBarModule,
    MatTableModule,
    MatPaginatorModule,
    MatChipsModule,
    MatTooltipModule,
    BaseChartDirective
  ]
})
export class DashboardModule { }
