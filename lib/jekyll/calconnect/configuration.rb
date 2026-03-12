# frozen_string_literal: true

module Jekyll
  module CalConnect
    class Configuration
      DEFAULTS = {
        "logo" => "/assets/images/logo-purple.svg",
        "logo_dark" => "/assets/images/logo-white.svg",
        "organization_name" => "CalConnect",
        "dark_mode" => true,
        "use_vite" => false,
        "navigation" => {
          "header_links" => []
        }
      }.freeze

      class << self
        def setup(site)
          @site = site
          apply_defaults
        end

        def config
          @config ||= @site.config["calconnect"] || {}
        end

        def apply_defaults
          DEFAULTS.each do |key, value|
            if config[key].nil?
              config[key] = value
            elsif value.is_a?(Hash) && config[key].is_a?(Hash)
              config[key] = value.merge(config[key])
            end
          end
        end

        def [](key)
          config[key]
        end

        def dark_mode?
          config["dark_mode"] == true
        end

        def vite?
          config["use_vite"] == true
        end

        def header_links
          config.dig("navigation", "header_links") || []
        end
      end
    end
  end
end
