output "container_app_environment_id" {
  value = azurerm_container_app_environment.devsecops.id
}

output "log_analytics_workspace_id" {
  value = azurerm_log_analytics_workspace.devsecops.id
}